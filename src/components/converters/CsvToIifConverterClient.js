'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, { downloadBlob } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  autoMapBankCsvHeaders,
  rowsToIif,
  SAMPLE_BANK_CSV,
} from '@/lib/accounting-codecs';
import { parseCsv } from '@/lib/calendar-codecs';
import { readSpreadsheetFile } from '@/lib/excel-helpers';

const MAPPING_FIELDS = [
  { key: 'date', label: 'Transaction Date', required: true },
  { key: 'name', label: 'Payee / Name', required: true },
  { key: 'amount', label: 'Signed Amount (or Debit/Credit)', required: false },
  { key: 'debit', label: 'Debit / Expense (Optional)', required: false },
  { key: 'credit', label: 'Credit / Deposit (Optional)', required: false },
  { key: 'category', label: 'Offset Account / Category (Optional)', required: false },
  { key: 'memo', label: 'Memo (Optional)', required: false },
  { key: 'checkNum', label: 'Doc / Check # (Optional)', required: false },
];

export default function CsvToIifConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [mapping, setMapping] = useState({});

  const [bankAccount, setBankAccount] = useState('Checking');
  const [expenseAccount, setExpenseAccount] = useState('Uncategorized Expenses');
  const [incomeAccount, setIncomeAccount] = useState('Uncategorized Income');
  const [doubleEntry, setDoubleEntry] = useState(true);

  const [iifResult, setIifResult] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a .csv or .xlsx bank/transaction file to map columns and build a QuickBooks Desktop .iif file.'
  );

  function applyTable(nextHeaders, nextRows, fileObj) {
    setSelectedFile(fileObj);
    setHeaders(nextHeaders);
    setRows(nextRows);
    setMapping(autoMapBankCsvHeaders(nextHeaders));
    setIifResult(null);
    setError('');
    setStatusMessage(
      `Loaded ${nextRows.length.toLocaleString()} rows from ${fileObj.name}. Review mappings and generate .IIF.`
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
      setError(err.message || 'Unable to read spreadsheet.');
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
    setIifResult(null);
    setError('');
    setStatusMessage(
      'Upload a .csv or .xlsx bank/transaction file to map columns and build a QuickBooks Desktop .iif file.'
    );
  }

  function handleConvert() {
    if (!rows.length) return;
    setError('');
    try {
      if (!mapping.date) throw new Error('Please map the Transaction Date column.');
      if (!mapping.amount && !mapping.debit && !mapping.credit) {
        throw new Error('Please map Amount or Debit/Credit columns.');
      }

      const res = rowsToIif(rows, mapping, {
        bankAccount,
        expenseAccount,
        incomeAccount,
        doubleEntry,
      });
      setIifResult(res);
      setStatusMessage(
        `Generated QuickBooks Desktop .IIF with ${res.transactionCount.toLocaleString()} transactions.`
      );
    } catch (err) {
      setIifResult(null);
      setError(err.message || 'CSV to IIF conversion failed.');
    }
  }

  function handleDownload() {
    if (!iifResult) return;
    const baseName = (selectedFile?.name || 'quickbooks-import').replace(/\.(csv|tsv|xlsx|xls|ods)$/i, '');
    downloadBlob(iifResult.text, `${baseName}.iif`, 'text/plain;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!iifResult) return [];
    return [
      { label: 'Transactions', value: iifResult.transactionCount.toLocaleString() },
      { label: 'Skipped Rows', value: iifResult.skippedCount.toLocaleString() },
      { label: 'Entry Mode', value: doubleEntry ? 'Balanced TRNS+SPL' : 'Single TRNS' },
      { label: 'IIF Size', value: `${iifResult.text.length.toLocaleString()} B` },
    ];
  }, [iifResult, doubleEntry]);

  return (
    <BinaryConverterShell
      badge="QuickBooks Desktop"
      title="CSV & Excel to IIF Converter"
      description="Convert CSV or Excel (.xlsx) transaction spreadsheets into balanced QuickBooks Desktop .iif files (TRNS + SPL + ENDTRNS) locally in your browser."
      accept=".csv,.tsv,.xlsx,.xls,.ods"
      fileHint="Supports bank CSV exports, expense logs, and Excel (.xlsx / .xls) spreadsheets."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={rows.length > 0}
      convertLabel="Generate .IIF File"
      isBusy={isBusy}
      canDownload={Boolean(iifResult)}
      onDownload={handleDownload}
      downloadLabel="Download .IIF"
      copyText={iifResult?.text || ''}
      metrics={metrics}
      previewText={iifResult?.text || ''}
      previewTitle="Generated .IIF Preview"
      warnings={iifResult?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Financial spreadsheets stay entirely inside your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="iif-bank-acct" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            QuickBooks Bank Account
          </label>
          <input
            id="iif-bank-acct"
            type="text"
            value={bankAccount}
            onChange={(e) => setBankAccount(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="iif-exp-acct" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Default Expense Offset
          </label>
          <input
            id="iif-exp-acct"
            type="text"
            value={expenseAccount}
            onChange={(e) => setExpenseAccount(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="iif-inc-acct" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Default Income Offset
          </label>
          <input
            id="iif-inc-acct"
            type="text"
            value={incomeAccount}
            onChange={(e) => setIncomeAccount(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div className="flex items-end">
          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
            <input
              type="checkbox"
              checked={doubleEntry}
              onChange={(e) => setDoubleEntry(e.target.checked)}
              className="h-4 w-4 accent-yellow-400"
            />
            <span>Balanced Double-Entry (SPL)</span>
          </label>
        </div>
      </div>

      {headers.length > 0 && (
        <>
          <div className="mt-5 border-t border-zinc-800 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Column Mapping ({headers.length} columns)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

          {iifResult?.previewRows && (
            <DataPreviewTable
              headers={['Date', 'Type', 'Account', 'Offset', 'Payee', 'Amount', 'Memo']}
              rows={iifResult.previewRows}
              title="Generated IIF Transactions"
            />
          )}
        </>
      )}
    </BinaryConverterShell>
  );
}
