'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, { downloadBlob } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  autoMapBankCsvHeaders,
  rowsToQbo,
  SAMPLE_BANK_CSV,
} from '@/lib/accounting-codecs';
import { parseCsv } from '@/lib/calendar-codecs';
import { readSpreadsheetFile } from '@/lib/excel-helpers';

const MAPPING_FIELDS = [
  { key: 'date', label: 'Transaction Date', required: true },
  { key: 'name', label: 'Payee / Description', required: true },
  { key: 'amount', label: 'Signed Amount (or use Debit/Credit)', required: false },
  { key: 'debit', label: 'Debit / Withdrawal (Optional)', required: false },
  { key: 'credit', label: 'Credit / Deposit (Optional)', required: false },
  { key: 'memo', label: 'Memo / Notes (Optional)', required: false },
  { key: 'checkNum', label: 'Check / Reference # (Optional)', required: false },
];

export default function CsvToQboConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [mapping, setMapping] = useState({});

  const [acctType, setAcctType] = useState('CHECKING');
  const [bankId, setBankId] = useState('121000358');
  const [acctId, setAcctId] = useState('0000123456');
  const [currency, setCurrency] = useState('USD');
  const [intuBid, setIntuBid] = useState('3000');
  const [orgName, setOrgName] = useState('First National Bank');
  const [invertAmounts, setInvertAmounts] = useState(false);

  const [qboResult, setQboResult] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a bank .csv or .xlsx statement to map columns and build a QuickBooks Web Connect (.qbo) file.'
  );

  function applyTable(nextHeaders, nextRows, fileObj) {
    setSelectedFile(fileObj);
    setHeaders(nextHeaders);
    setRows(nextRows);
    setMapping(autoMapBankCsvHeaders(nextHeaders));
    setQboResult(null);
    setError('');
    setStatusMessage(
      `Loaded ${nextRows.length.toLocaleString()} rows from ${fileObj.name}. Review mappings and generate .QBO.`
    );
  }

  async function handleFileSelected(file) {
    setIsBusy(true);
    setError('');
    try {
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.csv') || lower.endsWith('.tsv') || lower.endsWith('.txt')) {
        const text = await file.text();
        const parsed = parseCsv(text);
        applyTable(parsed.headers, parsed.rows, file);
      } else {
        const wb = await readSpreadsheetFile(file);
        const first = wb.sheets[wb.sheetNames[0]];
        applyTable(first.headers, first.rows, file);
      }
    } catch (err) {
      setHeaders([]);
      setRows([]);
      setError(err.message || 'Unable to parse bank statement file.');
    } finally {
      setIsBusy(false);
    }
  }

  function handleLoadSample() {
    const parsed = parseCsv(SAMPLE_BANK_CSV);
    applyTable(parsed.headers, parsed.rows, {
      name: 'bank-transactions.csv',
      size: SAMPLE_BANK_CSV.length,
    });
  }

  function handleClear() {
    setSelectedFile(null);
    setHeaders([]);
    setRows([]);
    setMapping({});
    setQboResult(null);
    setError('');
    setStatusMessage(
      'Upload a bank .csv or .xlsx statement to map columns and build a QuickBooks Web Connect (.qbo) file.'
    );
  }

  function handleConvert() {
    if (!rows.length) return;
    setError('');
    try {
      if (!mapping.date) throw new Error('Please map the Transaction Date column.');
      if (!mapping.amount && !mapping.debit && !mapping.credit) {
        throw new Error('Please map either a signed Amount column or Debit/Credit columns.');
      }

      const res = rowsToQbo(rows, mapping, {
        acctType,
        bankId,
        acctId,
        currency,
        intuBid,
        orgName,
        invertAmounts,
      });
      setQboResult(res);
      setStatusMessage(
        `Generated QuickBooks .QBO with ${res.transactionCount.toLocaleString()} transactions${res.skippedCount ? ` (${res.skippedCount} skipped)` : ''}.`
      );
    } catch (err) {
      setQboResult(null);
      setError(err.message || 'CSV to QBO conversion failed.');
    }
  }

  function handleDownload() {
    if (!qboResult) return;
    const baseName = (selectedFile?.name || 'statement').replace(/\.(csv|tsv|xlsx|xls|ods)$/i, '');
    downloadBlob(qboResult.text, `${baseName}.qbo`, 'application/vnd.intu.qbo;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!qboResult) return [];
    return [
      { label: 'Transactions', value: qboResult.transactionCount.toLocaleString() },
      { label: 'Total Credits', value: `${currency} ${qboResult.totalCredits.toFixed(2)}` },
      { label: 'Total Debits', value: `${currency} ${qboResult.totalDebits.toFixed(2)}` },
      { label: 'Intuit BID', value: intuBid || '3000' },
    ];
  }, [qboResult, currency, intuBid]);

  return (
    <BinaryConverterShell
      badge="QuickBooks Online & Desktop"
      title="CSV & Excel to QBO Converter"
      description="Convert CSV or Excel (.xlsx) bank statements into QuickBooks Web Connect (.qbo) files locally in your browser. Supports Checking, Savings, and Credit Card accounts."
      accept=".csv,.tsv,.xlsx,.xls,.ods"
      fileHint="Supports bank CSV downloads, Credit Card statements, and Excel (.xlsx / .xls) files."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={rows.length > 0}
      convertLabel="Generate .QBO File"
      isBusy={isBusy}
      canDownload={Boolean(qboResult)}
      onDownload={handleDownload}
      downloadLabel="Download .QBO"
      copyText={qboResult?.text || ''}
      metrics={metrics}
      previewText={qboResult?.text || ''}
      previewTitle="Generated .QBO (OFX 1.02) Preview"
      warnings={qboResult?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Your bank transactions never leave your browser—zero server uploads."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="qbo-acct-type" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Account Type
          </label>
          <select
            id="qbo-acct-type"
            value={acctType}
            onChange={(e) => setAcctType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="CHECKING">Checking (CHECKING)</option>
            <option value="SAVINGS">Savings (SAVINGS)</option>
            <option value="CREDITCARD">Credit Card (CREDITCARD)</option>
          </select>
        </div>

        <div>
          <label htmlFor="qbo-bank-id" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Routing / Bank ID
          </label>
          <input
            id="qbo-bank-id"
            type="text"
            value={bankId}
            onChange={(e) => setBankId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="qbo-acct-id" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Account Number / ID
          </label>
          <input
            id="qbo-acct-id"
            type="text"
            value={acctId}
            onChange={(e) => setAcctId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="qbo-currency" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Currency
          </label>
          <select
            id="qbo-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="USD">USD ($)</option>
            <option value="CAD">CAD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="AUD">AUD ($)</option>
          </select>
        </div>

        <div>
          <label htmlFor="qbo-intubid" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Intuit Bank ID (INTU.BID)
          </label>
          <input
            id="qbo-intubid"
            type="text"
            value={intuBid}
            onChange={(e) => setIntuBid(e.target.value)}
            placeholder="3000"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div className="flex items-end">
          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
            <input
              type="checkbox"
              checked={invertAmounts}
              onChange={(e) => setInvertAmounts(e.target.checked)}
              className="h-4 w-4 accent-yellow-400"
            />
            <span>Invert Sign (+/-)</span>
          </label>
        </div>
      </div>

      {headers.length > 0 && (
        <>
          <div className="mt-5 border-t border-zinc-800 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Map Statement Columns ({headers.length} columns detected)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MAPPING_FIELDS.map((field) => (
                <label key={field.key} className="block text-xs font-semibold text-zinc-300">
                  {field.label} {field.required && <span className="text-yellow-400">*</span>}
                  <select
                    value={mapping[field.key] || ''}
                    onChange={(e) =>
                      setMapping((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-sm font-normal text-zinc-100"
                  >
                    <option value="">-- Skip --</option>
                    {headers.map((h) => (
                      <option key={`${field.key}-${h}`} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          {qboResult?.previewRows && (
            <DataPreviewTable
              headers={['Date', 'Type', 'Payee', 'Amount', 'Memo', 'FITID']}
              rows={qboResult.previewRows}
              title="QBO Transaction Preview"
            />
          )}
        </>
      )}
    </BinaryConverterShell>
  );
}
