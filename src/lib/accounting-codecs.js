/**
 * Pure client-side QuickBooks, Bank Statement & Accounting Data Codecs.
 * Supports QBO / OFX / QFX (SGML & XML), QuickBooks Desktop IIF, SWIFT MT940, and CSV/Excel mapping.
 * Reuses RFC 4180 CSV & flexible date utilities from calendar-codecs.js.
 */

import { parseFlexibleDate } from './calendar-codecs.js';

export const SAMPLE_QBO_TEXT = `OFXHEADER:100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:USASCII
CHARSET:1252
COMPRESSION:NONE
OLDFILEUID:NONE
NEWFILEUID:NONE

<OFX>
  <SIGNONMSGSRSV1>
    <SONRS>
      <STATUS><CODE>0<SEVERITY>INFO</STATUS>
      <DTSERVER>20260331120000
      <LANGUAGE>ENG
      <FI><ORG>First National Bank<FID>1001</FI>
      <INTU.BID>3000
    </SONRS>
  </SIGNONMSGSRSV1>
  <BANKMSGSRSV1>
    <STMTTRNRS>
      <TRNUID>1
      <STATUS><CODE>0<SEVERITY>INFO</STATUS>
      <STMTRS>
        <CURDEF>USD
        <BANKACCTFROM>
          <BANKID>121000358
          <ACCTID>987654321
          <ACCTTYPE>CHECKING
        </BANKACCTFROM>
        <BANKTRANLIST>
          <DTSTART>20260301000000
          <DTEND>20260331235959
          <STMTTRN>
            <TRNTYPE>CREDIT
            <DTPOSTED>20260305120000
            <TRNAMT>4250.00
            <FITID>20260305001
            <NAME>STRIPE PAYOUT
            <MEMO>Weekly merchant settlement
          </STMTTRN>
          <STMTTRN>
            <TRNTYPE>DEBIT
            <DTPOSTED>20260309120000
            <TRNAMT>-184.50
            <FITID>20260309002
            <NAME>AMAZON WEB SERVICES
            <MEMO>Cloud hosting invoice #8812
          </STMTTRN>
          <STMTTRN>
            <TRNTYPE>CHECK
            <DTPOSTED>20260314120000
            <TRNAMT>-950.00
            <FITID>20260314003
            <CHECKNUM>1042
            <NAME>OFFICE LEASE PARTNERS
            <MEMO>Suite 300 monthly rent
          </STMTTRN>
        </BANKTRANLIST>
        <LEDGERBAL>
          <BALAMT>15420.75
          <DTASOF>20260331120000
        </LEDGERBAL>
      </STMTRS>
    </STMTTRNRS>
  </BANKMSGSRSV1>
</OFX>`;

export const SAMPLE_OFX_TEXT = SAMPLE_QBO_TEXT.replace('<INTU.BID>3000', '<INTU.BID>2430');
export const SAMPLE_QFX_TEXT = SAMPLE_QBO_TEXT.replace('<INTU.BID>3000', '<INTU.BID>10898');

export const SAMPLE_BANK_CSV = `Date,Payee,Memo,Amount,Check Number
2026-03-05,STRIPE PAYOUT,Weekly merchant settlement,4250.00,
2026-03-09,AMAZON WEB SERVICES,Cloud hosting invoice #8812,-184.50,
2026-03-14,OFFICE LEASE PARTNERS,Suite 300 monthly rent,-950.00,1042`;

export const SAMPLE_IIF_TEXT = `!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tMEMO
!SPL\tSPLID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tMEMO
!ENDTRNS
TRNS\t1\tDEPOSIT\t03/05/2026\tChecking\tSTRIPE PAYOUT\t4250.00\tWeekly merchant settlement
SPL\t1\tDEPOSIT\t03/05/2026\tSales Income\tSTRIPE PAYOUT\t-4250.00\tWeekly merchant settlement
ENDTRNS
TRNS\t2\tCHECK\t03/09/2026\tChecking\tAMAZON WEB SERVICES\t-184.50\tCloud hosting invoice
SPL\t2\tCHECK\t03/09/2026\tSoftware & Hosting\tAMAZON WEB SERVICES\t184.50\tCloud hosting invoice
ENDTRNS`;

export const SAMPLE_MT940_TEXT = `:20:STMT20260331
:25:DE89370400440532013000
:28C:00042/001
:60F:C260301EUR12500,00
:61:2603050305C2450,50NTRFNONREF//INV-2026-88
:86:SEPA CREDIT TRANSFER CLIENT ACME GMBH INVOICE 2026-88
:61:2603100310D390,25NDDTNONREF//CLOUD-991
:86:DIRECT DEBIT CLOUD INFRASTRUCTURE MARCH 2026
:61:2603180318D1120,00NTRFNONREF//PAYROLL-03
:86:SEPA TRANSFER CONTRACTOR RETAINER MARCH
:62F:C260331EUR13440,25
-`;

function pad2(n) {
  return String(n).padStart(2, '0');
}

function escapeXmlChars(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cleanSingleLine(val = '') {
  return String(val).replace(/[\t\r\n]+/g, ' ').trim();
}

function parseOfxDate(raw = '') {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (digits.length < 8) return { iso: '', us: '', eu: '' };
  const y = digits.slice(0, 4);
  const m = digits.slice(4, 6);
  const d = digits.slice(6, 8);
  return {
    iso: `${y}-${m}-${d}`,
    us: `${m}/${d}/${y}`,
    eu: `${d}/${m}/${y}`,
  };
}

function formatDateChoice(isoDate, format = 'us') {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
  const [y, m, d] = isoDate.split('-');
  if (format === 'iso') return `${y}-${m}-${d}`;
  if (format === 'eu') return `${d}/${m}/${y}`;
  return `${m}/${d}/${y}`;
}

function extractOfxTag(block, tag) {
  // Works for both SGML (<TAG>value\n) and XML (<TAG>value</TAG>)
  const regex = new RegExp(`<${tag}>([^<\\r\\n]+)`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

/**
 * Parse QBO, OFX, or QFX documents (SGML 1.x and XML 2.x, Bank and Credit Card statements).
 */
export function parseOfxDocument(text) {
  if (!text || !String(text).trim()) {
    throw new Error('Input file is empty.');
  }
  if (!/<OFX>/i.test(text) && !/<STMTTRN>/i.test(text)) {
    throw new Error('Not a valid QBO / OFX / QFX document (missing <OFX> or <STMTTRN> tags).');
  }

  const isCreditCard = /<CCSTMTRS>|<CREDITCARDMSGSRSV1>/i.test(text);
  const meta = {
    currency: extractOfxTag(text, 'CURDEF') || 'USD',
    bankId: extractOfxTag(text, 'BANKID'),
    acctId: extractOfxTag(text, 'ACCTID'),
    acctType: isCreditCard ? 'CREDITCARD' : extractOfxTag(text, 'ACCTTYPE') || 'CHECKING',
    org: extractOfxTag(text, 'ORG'),
    fid: extractOfxTag(text, 'FID'),
    intuBid: extractOfxTag(text, 'INTU.BID'),
    dtStart: parseOfxDate(extractOfxTag(text, 'DTSTART')).iso,
    dtEnd: parseOfxDate(extractOfxTag(text, 'DTEND')).iso,
    ledgerBal: extractOfxTag(text, 'BALAMT'),
    ledgerDate: parseOfxDate(extractOfxTag(text, 'DTASOF')).iso,
  };

  const transactions = [];
  const warnings = [];
  const blockRegex = /<STMTTRN>([\s\S]*?)(?:<\/STMTTRN>|(?=<STMTTRN>|<\/BANKTRANLIST>|<\/CCSTMTRS>|<\/STMTRS>))/gi;
  let match;

  while ((match = blockRegex.exec(text)) !== null) {
    const block = match[1];
    const dtPosted = extractOfxTag(block, 'DTPOSTED');
    const parsedDt = parseOfxDate(dtPosted);
    const rawAmt = extractOfxTag(block, 'TRNAMT');
    const amount = Number.parseFloat(rawAmt);

    if (!parsedDt.iso || Number.isNaN(amount)) {
      warnings.push(`Skipped malformed <STMTTRN> block (DTPOSTED="${dtPosted}", TRNAMT="${rawAmt}").`);
      continue;
    }

    const trnType = (extractOfxTag(block, 'TRNTYPE') || (amount < 0 ? 'DEBIT' : 'CREDIT')).toUpperCase();
    const fitId = extractOfxTag(block, 'FITID');
    const checkNum = extractOfxTag(block, 'CHECKNUM');
    const refNum = extractOfxTag(block, 'REFNUM');
    const name = cleanSingleLine(extractOfxTag(block, 'NAME') || extractOfxTag(block, 'PAYEE')) || 'Bank Transaction';
    const memo = cleanSingleLine(extractOfxTag(block, 'MEMO'));

    transactions.push({
      isoDate: parsedDt.iso,
      usDate: parsedDt.us,
      euDate: parsedDt.eu,
      type: trnType,
      amount,
      debit: amount < 0 ? Math.abs(amount) : 0,
      credit: amount > 0 ? amount : 0,
      name,
      memo,
      fitId,
      checkNum,
      refNum,
    });
  }

  if (!transactions.length) {
    throw new Error('No valid <STMTTRN> transactions found inside this file.');
  }

  const totalCredits = transactions.reduce((s, t) => s + t.credit, 0);
  const totalDebits = transactions.reduce((s, t) => s + t.debit, 0);

  return {
    meta,
    transactions,
    transactionCount: transactions.length,
    totalCredits,
    totalDebits,
    netFlow: totalCredits - totalDebits,
    warnings,
  };
}

export function ofxTransactionsToTabular(parsed, { dateFormat = 'us' } = {}) {
  const headers = [
    'Date',
    'Type',
    'Name / Payee',
    'Memo',
    'Amount',
    'Debit',
    'Credit',
    'Check #',
    'FITID',
    'Account ID',
    'Currency',
  ];

  const rows = parsed.transactions.map((t) => ({
    Date: formatDateChoice(t.isoDate, dateFormat),
    Type: t.type,
    'Name / Payee': t.name,
    Memo: t.memo,
    Amount: t.amount.toFixed(2),
    Debit: t.debit > 0 ? t.debit.toFixed(2) : '',
    Credit: t.credit > 0 ? t.credit.toFixed(2) : '',
    'Check #': t.checkNum,
    FITID: t.fitId,
    'Account ID': parsed.meta.acctId || '',
    Currency: parsed.meta.currency || 'USD',
  }));

  return { headers, rows };
}

/**
 * Parse currency numbers like "$1,250.50", "(184.50)", "-$95.00" safely.
 */
export function parseAccountingNumber(val) {
  if (typeof val === 'number') return Number.isFinite(val) ? val : Number.NaN;
  const raw = String(val ?? '').trim();
  if (!raw) return Number.NaN;

  const isParenNegative = /^\(.*\)$/.test(raw);
  const cleaned = raw.replace(/[$,€£¥\s()]/g, '');
  if (!cleaned) return Number.NaN;
  const num = Number.parseFloat(cleaned);
  if (Number.isNaN(num)) return Number.NaN;
  return isParenNegative ? -Math.abs(num) : num;
}

function resolveRowAmount(row, mapping, invertAmounts = false) {
  let amount = Number.NaN;
  if (mapping.amount && String(row[mapping.amount] ?? '').trim() !== '') {
    amount = parseAccountingNumber(row[mapping.amount]);
  } else {
    const creditVal = mapping.credit ? parseAccountingNumber(row[mapping.credit]) : Number.NaN;
    const debitVal = mapping.debit ? parseAccountingNumber(row[mapping.debit]) : Number.NaN;
    const hasCredit = !Number.isNaN(creditVal) && creditVal !== 0;
    const hasDebit = !Number.isNaN(debitVal) && debitVal !== 0;
    if (hasCredit && hasDebit) {
      amount = Math.abs(creditVal) - Math.abs(debitVal);
    } else if (hasCredit) {
      amount = Math.abs(creditVal);
    } else if (hasDebit) {
      amount = -Math.abs(debitVal);
    } else if (
      (mapping.credit && String(row[mapping.credit] ?? '').trim() === '0') ||
      (mapping.debit && String(row[mapping.debit] ?? '').trim() === '0')
    ) {
      amount = 0;
    }
  }
  if (!Number.isNaN(amount) && invertAmounts) {
    amount = -amount;
  }
  return amount;
}

/**
 * Generate a QuickBooks Web Connect (.qbo) OFX 1.02 SGML file from CSV/Excel rows.
 */
export function rowsToQbo(
  rows,
  mapping,
  {
    acctType = 'CHECKING',
    bankId = '121000358',
    acctId = '0000123456',
    currency = 'USD',
    intuBid = '3000',
    orgName = 'Bank Statement',
    invertAmounts = false,
  } = {}
) {
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('No transaction rows available to convert.');
  }

  const parsedTxns = [];
  const warnings = [];
  let skippedCount = 0;

  rows.forEach((row, idx) => {
    const rawDate = mapping.date ? row[mapping.date] : '';
    if (rawDate === undefined || rawDate === null || String(rawDate).trim() === '') {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: missing date.`);
      return;
    }

    let parsedDate;
    try {
      parsedDate = parseFlexibleDate(rawDate);
    } catch {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: unrecognized date "${rawDate}".`);
      return;
    }

    const amount = resolveRowAmount(row, mapping, invertAmounts);
    if (Number.isNaN(amount)) {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: invalid or missing amount.`);
      return;
    }

    const name = cleanSingleLine(mapping.name ? row[mapping.name] : '') || 'Bank Transaction';
    const memo = cleanSingleLine(mapping.memo ? row[mapping.memo] : '');
    const checkNum = cleanSingleLine(mapping.checkNum ? row[mapping.checkNum] : '');
    const ymd = `${parsedDate.year}${pad2(parsedDate.month)}${pad2(parsedDate.day)}`;
    const isoDate = `${parsedDate.year}-${pad2(parsedDate.month)}-${pad2(parsedDate.day)}`;

    const trnType = checkNum
      ? 'CHECK'
      : amount < 0
        ? 'DEBIT'
        : 'CREDIT';

    const fitId = `${ymd}${String(idx + 1).padStart(5, '0')}`;

    parsedTxns.push({
      ymd,
      isoDate,
      amount,
      trnType,
      name: name.slice(0, 32),
      memo: memo.slice(0, 255),
      checkNum,
      fitId,
    });
  });

  if (!parsedTxns.length) {
    throw new Error('No valid transactions were generated. Check your Date and Amount column mappings.');
  }

  const sortedYmds = parsedTxns.map((t) => t.ymd).sort();
  const dtStart = `${sortedYmds[0]}000000`;
  const dtEnd = `${sortedYmds[sortedYmds.length - 1]}235959`;
  const now = new Date();
  const dtServer = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}120000`;

  const totalCredits = parsedTxns.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalDebits = parsedTxns.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const netFlow = totalCredits - totalDebits;

  const isCreditCard = acctType === 'CREDITCARD';
  const stmtBlocks = parsedTxns
    .map((t) => {
      const lines = [
        '          <STMTTRN>',
        `            <TRNTYPE>${t.trnType}`,
        `            <DTPOSTED>${t.ymd}120000`,
        `            <TRNAMT>${t.amount.toFixed(2)}`,
        `            <FITID>${t.fitId}`,
      ];
      if (t.checkNum) lines.push(`            <CHECKNUM>${escapeXmlChars(t.checkNum)}`);
      lines.push(`            <NAME>${escapeXmlChars(t.name)}`);
      if (t.memo) lines.push(`            <MEMO>${escapeXmlChars(t.memo)}`);
      lines.push('          </STMTTRN>');
      return lines.join('\r\n');
    })
    .join('\r\n');

  const acctBlock = isCreditCard
    ? `        <CCACCTFROM>
          <ACCTID>${escapeXmlChars(acctId || '0000123456')}
        </CCACCTFROM>`
    : `        <BANKACCTFROM>
          <BANKID>${escapeXmlChars(bankId || '121000358')}
          <ACCTID>${escapeXmlChars(acctId || '0000123456')}
          <ACCTTYPE>${acctType}
        </BANKACCTFROM>`;

  const msgWrapperOpen = isCreditCard ? '<CREDITCARDMSGSRSV1>\r\n    <CCSTMTTRNRS>\r\n      <TRNUID>1\r\n      <STATUS><CODE>0<SEVERITY>INFO</STATUS>\r\n      <CCSTMTRS>' : '<BANKMSGSRSV1>\r\n    <STMTTRNRS>\r\n      <TRNUID>1\r\n      <STATUS><CODE>0<SEVERITY>INFO</STATUS>\r\n      <STMTRS>';
  const msgWrapperClose = isCreditCard ? '      </CCSTMTRS>\r\n    </CCSTMTTRNRS>\r\n  </CREDITCARDMSGSRSV1>' : '      </STMTRS>\r\n    </STMTTRNRS>\r\n  </BANKMSGSRSV1>';

  const text = `OFXHEADER:100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:USASCII
CHARSET:1252
COMPRESSION:NONE
OLDFILEUID:NONE
NEWFILEUID:NONE

<OFX>
  <SIGNONMSGSRSV1>
    <SONRS>
      <STATUS><CODE>0<SEVERITY>INFO</STATUS>
      <DTSERVER>${dtServer}
      <LANGUAGE>ENG
      <FI><ORG>${escapeXmlChars(orgName || 'Bank Statement')}<FID>1001</FI>
      <INTU.BID>${escapeXmlChars(intuBid || '3000')}
    </SONRS>
  </SIGNONMSGSRSV1>
  ${msgWrapperOpen}
        <CURDEF>${escapeXmlChars(currency || 'USD')}
${acctBlock}
        <BANKTRANLIST>
          <DTSTART>${dtStart}
          <DTEND>${dtEnd}
${stmtBlocks}
        </BANKTRANLIST>
        <LEDGERBAL>
          <BALAMT>${netFlow.toFixed(2)}
          <DTASOF>${dtEnd}
        </LEDGERBAL>
  ${msgWrapperClose}
</OFX>`.replace(/\n/g, '\r\n').replace(/\r\r\n/g, '\r\n');

  const previewRows = parsedTxns.map((t) => ({
    Date: t.isoDate,
    Type: t.trnType,
    Payee: t.name,
    Amount: t.amount.toFixed(2),
    Memo: t.memo,
    FITID: t.fitId,
  }));

  return {
    text,
    transactionCount: parsedTxns.length,
    skippedCount,
    totalCredits,
    totalDebits,
    netFlow,
    previewRows,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// QuickBooks Desktop IIF <-> CSV
// ---------------------------------------------------------------------------

/**
 * Parse a QuickBooks Desktop .iif file into named section tables (TRNS, SPL, CUST, VEND, ACCNT, etc.).
 */
export function parseIif(iifText) {
  if (!iifText || !String(iifText).trim()) {
    throw new Error('IIF input is empty.');
  }

  const lines = String(iifText)
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((l) => l.trim() !== '');

  const headerDefs = {};
  const sections = {};
  const warnings = [];

  for (const line of lines) {
    const cols = line.split('\t');
    const tag = String(cols[0] || '').trim();
    if (!tag) continue;

    if (tag.startsWith('!')) {
      const sectionName = tag.slice(1).toUpperCase();
      if (sectionName === 'ENDTRNS') continue;
      headerDefs[sectionName] = cols.slice(1).map((c, idx) => String(c || '').trim() || `Col${idx + 1}`);
      if (!sections[sectionName]) {
        sections[sectionName] = { headers: headerDefs[sectionName], rows: [] };
      }
      continue;
    }

    const sectionName = tag.toUpperCase();
    if (sectionName === 'ENDTRNS') continue;

    const headers = headerDefs[sectionName];
    if (!headers) {
      warnings.push(`Found "${sectionName}" data row before "!${sectionName}" header.`);
      continue;
    }

    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx + 1] !== undefined ? cols[idx + 1] : '';
    });
    sections[sectionName].rows.push(obj);
  }

  const sectionNames = Object.keys(sections).filter((k) => sections[k].rows.length > 0);
  if (!sectionNames.length) {
    throw new Error('No valid QuickBooks IIF tables found. Ensure the file includes !TRNS/!CUST headers and tab-delimited rows.');
  }

  const totalRows = sectionNames.reduce((sum, name) => sum + sections[name].rows.length, 0);

  return {
    sections,
    sectionNames,
    totalRows,
    warnings,
  };
}

/**
 * Convert CSV/Excel rows into a QuickBooks Desktop .iif transaction file (balanced double-entry optional).
 */
export function rowsToIif(
  rows,
  mapping,
  {
    bankAccount = 'Checking',
    expenseAccount = 'Uncategorized Expenses',
    incomeAccount = 'Uncategorized Income',
    doubleEntry = true,
  } = {}
) {
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('No rows available to convert to IIF.');
  }

  const lines = [
    '!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO',
    '!SPL\tSPLID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO',
    '!ENDTRNS',
  ];

  const previewRows = [];
  const warnings = [];
  let transactionCount = 0;
  let skippedCount = 0;

  rows.forEach((row, idx) => {
    const rawDate = mapping.date ? row[mapping.date] : '';
    if (rawDate === undefined || rawDate === null || String(rawDate).trim() === '') {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: missing date.`);
      return;
    }

    let parsedDate;
    try {
      parsedDate = parseFlexibleDate(rawDate);
    } catch {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: invalid date "${rawDate}".`);
      return;
    }

    const amount = resolveRowAmount(row, mapping, false);
    if (Number.isNaN(amount)) {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: invalid amount.`);
      return;
    }

    const usDate = `${pad2(parsedDate.month)}/${pad2(parsedDate.day)}/${parsedDate.year}`;
    const name = cleanSingleLine(mapping.name ? row[mapping.name] : '') || 'Payee';
    const memo = cleanSingleLine(mapping.memo ? row[mapping.memo] : '');
    const docNum = cleanSingleLine(mapping.checkNum ? row[mapping.checkNum] : '');
    const mappedCat = cleanSingleLine(mapping.category ? row[mapping.category] : '');

    const trnsType = docNum ? 'CHECK' : amount < 0 ? 'CHECK' : 'DEPOSIT';
    const id = transactionCount + 1;
    const offsetAcct = mappedCat || (amount < 0 ? expenseAccount : incomeAccount);

    lines.push(
      `TRNS\t${id}\t${trnsType}\t${usDate}\t${bankAccount}\t${name}\t${amount.toFixed(2)}\t${docNum}\t${memo}`
    );
    if (doubleEntry) {
      lines.push(
        `SPL\t${id}\t${trnsType}\t${usDate}\t${offsetAcct}\t${name}\t${(-amount).toFixed(2)}\t${docNum}\t${memo}`
      );
    }
    lines.push('ENDTRNS');

    previewRows.push({
      Date: usDate,
      Type: trnsType,
      Account: bankAccount,
      Offset: doubleEntry ? offsetAcct : '-',
      Payee: name,
      Amount: amount.toFixed(2),
      Memo: memo,
    });

    transactionCount += 1;
  });

  if (!transactionCount) {
    throw new Error('No valid transactions generated for IIF. Check Date and Amount mappings.');
  }

  return {
    text: lines.join('\r\n'),
    transactionCount,
    skippedCount,
    previewRows,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// SWIFT MT940 Parser -> Tabular CSV/Excel
// ---------------------------------------------------------------------------

function parseMt940Balance(raw = '') {
  // Format: C260301EUR12500,00
  const m = String(raw).trim().match(/^([CD])(\d{2})(\d{2})(\d{2})([A-Z]{3})([\d.,]+)$/i);
  if (!m) return null;
  const sign = m[1].toUpperCase() === 'D' ? -1 : 1;
  const year = 2000 + Number.parseInt(m[2], 10);
  const date = `${year}-${m[3]}-${m[4]}`;
  const currency = m[5].toUpperCase();
  const amount = sign * Number.parseFloat(m[6].replace(/\./g, '').replace(',', '.'));
  return { date, currency, amount };
}

function parseMt940Tag61(raw = '') {
  // :61:YYMMDD[MMDD](C|D|RC|RD)[FundsCode]Amount(N|F|S)XXXRef
  const clean = String(raw).trim();
  const m = clean.match(
    /^(\d{2})(\d{2})(\d{2})(?:\d{4})?(R?[CD])[A-Z]?([\d,]+)(?:([A-Z0-9]{4}))?(.*)$/i
  );
  if (!m) return null;

  const year = 2000 + Number.parseInt(m[1], 10);
  const isoDate = `${year}-${m[2]}-${m[3]}`;
  const dcMark = m[4].toUpperCase();
  const isDebit = dcMark === 'D' || dcMark === 'RC';
  const absAmount = Number.parseFloat(m[5].replace(',', '.'));
  const amount = isDebit ? -absAmount : absAmount;
  const swiftCode = (m[6] || '').toUpperCase();
  const reference = cleanSingleLine(m[7] || '').replace(/^\/\//, '');

  return {
    isoDate,
    dcMark,
    amount,
    debit: isDebit ? absAmount : 0,
    credit: !isDebit ? absAmount : 0,
    swiftCode,
    reference,
  };
}

/**
 * Parse SWIFT MT940 bank statements (.sta, .mt940, .940, .txt).
 */
export function parseMt940(text) {
  if (!text || !String(text).trim()) {
    throw new Error('MT940 input is empty.');
  }

  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/);
  const tags = [];
  let currentTag = null;

  for (const line of lines) {
    const tagMatch = line.match(/^:(\d{2}[A-Z]?):(.*)$/);
    if (tagMatch) {
      if (currentTag) tags.push(currentTag);
      currentTag = { code: tagMatch[1].toUpperCase(), value: tagMatch[2] };
    } else if (line.trim() === '-' || line.trim() === '-}') {
      if (currentTag) {
        tags.push(currentTag);
        currentTag = null;
      }
    } else if (currentTag) {
      currentTag.value += ` ${line.trim()}`;
    }
  }
  if (currentTag) tags.push(currentTag);

  if (!tags.length) {
    throw new Error('No SWIFT MT940 tags (:20:, :25:, :61:) found.');
  }

  let iban = '';
  let currency = '';
  let statementRef = '';
  let openingBalance = null;
  let closingBalance = null;
  const transactions = [];
  const warnings = [];
  let activeTxn = null;

  for (const tag of tags) {
    if (tag.code === '20') {
      statementRef = tag.value.trim();
    } else if (tag.code === '25') {
      iban = tag.value.trim();
    } else if (tag.code === '60F' || tag.code === '60M') {
      const bal = parseMt940Balance(tag.value);
      if (bal) {
        if (!openingBalance) openingBalance = bal;
        if (!currency) currency = bal.currency;
      }
    } else if (tag.code === '62F' || tag.code === '62M') {
      const bal = parseMt940Balance(tag.value);
      if (bal) {
        closingBalance = bal;
        if (!currency) currency = bal.currency;
      }
    } else if (tag.code === '61') {
      const parsed61 = parseMt940Tag61(tag.value);
      if (!parsed61) {
        warnings.push(`Could not parse :61: line "${tag.value.slice(0, 40)}"`);
        activeTxn = null;
        continue;
      }
      activeTxn = {
        ...parsed61,
        iban,
        currency: currency || 'EUR',
        statementRef,
        description: '',
      };
      transactions.push(activeTxn);
    } else if (tag.code === '86' && activeTxn) {
      // Clean structured SWIFT subfields like ?20, ?32 if present
      const cleaned86 = cleanSingleLine(tag.value.replace(/\?\d{2}/g, ' '));
      activeTxn.description = activeTxn.description
        ? `${activeTxn.description} ${cleaned86}`
        : cleaned86;
    }
  }

  if (!transactions.length) {
    throw new Error('No :61: transaction lines found inside this MT940 statement.');
  }

  const totalCredits = transactions.reduce((s, t) => s + t.credit, 0);
  const totalDebits = transactions.reduce((s, t) => s + t.debit, 0);

  return {
    iban,
    currency: currency || 'EUR',
    statementRef,
    openingBalance,
    closingBalance,
    transactions,
    transactionCount: transactions.length,
    totalCredits,
    totalDebits,
    warnings,
  };
}

export function mt940ToTabular(parsed, { dateFormat = 'iso' } = {}) {
  const headers = [
    'Value Date',
    'D/C',
    'Amount',
    'Debit',
    'Credit',
    'Currency',
    'SWIFT Type',
    'Reference',
    'Description (:86:)',
    'Account / IBAN',
  ];

  const rows = parsed.transactions.map((t) => ({
    'Value Date': formatDateChoice(t.isoDate, dateFormat),
    'D/C': t.dcMark,
    Amount: t.amount.toFixed(2),
    Debit: t.debit > 0 ? t.debit.toFixed(2) : '',
    Credit: t.credit > 0 ? t.credit.toFixed(2) : '',
    Currency: t.currency || parsed.currency,
    'SWIFT Type': t.swiftCode,
    Reference: t.reference,
    'Description (:86:)': t.description,
    'Account / IBAN': t.iban || parsed.iban,
  }));

  return { headers, rows };
}

// ---------------------------------------------------------------------------
// Auto-Mapper for Bank CSV/Excel Files
// ---------------------------------------------------------------------------

export function autoMapBankCsvHeaders(headers) {
  const lower = headers.map((h) => String(h).toLowerCase().trim());
  const pick = (exact, partial) => {
    for (const k of exact) {
      const i = lower.indexOf(k);
      if (i >= 0) return headers[i];
    }
    for (const k of partial) {
      const i = lower.findIndex((h) => h.includes(k));
      if (i >= 0) return headers[i];
    }
    return '';
  };

  return {
    date: pick(['date', 'posting date', 'transaction date', 'value date'], ['date', 'posted']),
    name: pick(['payee', 'name', 'merchant', 'description', 'title'], ['payee', 'name', 'merchant', 'vendor']),
    memo: pick(['memo', 'notes', 'details', 'description', 'narrative'], ['memo', 'detail', 'note', 'desc']),
    amount: pick(['amount', 'total', 'net amount', 'transaction amount'], ['amount', 'value']),
    debit: pick(['debit', 'withdrawal', 'outflow', 'expense'], ['debit', 'withdraw']),
    credit: pick(['credit', 'deposit', 'inflow', 'income'], ['credit', 'deposit']),
    checkNum: pick(['check number', 'check #', 'check', 'ref', 'reference'], ['check', 'docnum', 'ref']),
    category: pick(['category', 'account', 'offset account', 'class'], ['categor', 'account']),
  };
}
