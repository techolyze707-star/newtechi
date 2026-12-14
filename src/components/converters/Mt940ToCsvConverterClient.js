'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  mt940ToTabular,
  parseMt940,
  SAMPLE_MT940_TEXT,
} from '@/lib/accounting-codecs';
import { serializeCsv } from '@/lib/calendar-codecs';
import { exportRowsToExcel } from '@/lib/excel-helpers';

export default function Mt940ToCsvConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [dateFormat, setDateFormat] = useState('iso');
  const [delimiter, setDelimiter] = useState(',');
  const [includeBom, setIncludeBom] = useState(true);

  const [parsed, setParsed] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a SWIFT MT940 (.sta, .mt940, .940, .txt) bank statement to extract transactions into CSV or Excel.'
  );

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawText(text);
      const res = parseMt940(text);
      setParsed(res);
      setStatusMessage(
        `Parsed ${res.transactionCount.toLocaleString()} SWIFT MT940 lines from ${file.name}.`
      );
    } catch (err) {
      setParsed(null);
      setError(err.message || 'Failed to parse MT940 file.');
    }
  }

  function handleLoadSample() {
    try {
      setError('');
      setInputMode('text');
      setSelectedFile({ name: 'sepa-statement.mt940', size: SAMPLE_MT940_TEXT.length });
      setRawText(SAMPLE_MT940_TEXT);
      const res = parseMt940(SAMPLE_MT940_TEXT);
      setParsed(res);
      setStatusMessage(
        `Loaded sample SWIFT MT940 statement (${res.transactionCount} transactions, ${res.currency}).`
      );
    } catch (err) {
      setError(err.message || 'Failed to load sample MT940.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setRawText('');
    setParsed(null);
    setError('');
    setStatusMessage(
      'Upload a SWIFT MT940 (.sta, .mt940, .940, .txt) bank statement to extract transactions into CSV or Excel.'
    );
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawText.trim()) throw new Error('Please upload an MT940 file or paste SWIFT tags first.');
      const res = parseMt940(rawText);
      setParsed(res);
      setStatusMessage(`Extracted ${res.transactionCount.toLocaleString()} MT940 statement entries.`);
    } catch (err) {
      setParsed(null);
      setError(err.message || 'MT940 parsing failed.');
    }
  }

  const tabular = useMemo(() => {
    if (!parsed) return null;
    const t = mt940ToTabular(parsed, { dateFormat });
    const csvText = serializeCsv(t.headers, t.rows, { delimiter, includeBom });
    return { ...t, csvText };
  }, [parsed, dateFormat, delimiter, includeBom]);

  function handleDownloadCsv() {
    if (!tabular) return;
    const baseName = (selectedFile?.name || 'mt940-statement').replace(/\.(sta|mt940|940|txt)$/i, '');
    const ext = delimiter === '\t' ? 'tsv' : 'csv';
    downloadBlob(tabular.csvText, `${baseName}.${ext}`, 'text/csv;charset=utf-8');
  }

  async function handleDownloadExcel() {
    if (!tabular || !parsed) return;
    setIsBusy(true);
    try {
      const baseName = (selectedFile?.name || 'mt940-statement').replace(/\.(sta|mt940|940|txt)$/i, '');
      await exportRowsToExcel(tabular.headers, tabular.rows, {
        sheetName: 'MT940 Transactions',
        filename: `${baseName}.xlsx`,
        summaryRows: [
          ['SWIFT MT940 Field', 'Value'],
          ['Account / IBAN', parsed.iban || 'N/A'],
          ['Currency', parsed.currency],
          ['Opening Balance', parsed.openingBalance ? `${parsed.openingBalance.amount.toFixed(2)}` : 'N/A'],
          ['Closing Balance', parsed.closingBalance ? `${parsed.closingBalance.amount.toFixed(2)}` : 'N/A'],
          ['Total Credits', parsed.totalCredits.toFixed(2)],
          ['Total Debits', parsed.totalDebits.toFixed(2)],
        ],
      });
    } catch (err) {
      setError(err.message || 'Excel export failed.');
    } finally {
      setIsBusy(false);
    }
  }

  const metrics = useMemo(() => {
    if (!parsed) return [];
    const cur = parsed.currency || 'EUR';
    return [
      { label: 'Transactions', value: parsed.transactionCount.toLocaleString() },
      { label: 'Total Credits', value: `${cur} ${parsed.totalCredits.toFixed(2)}` },
      { label: 'Total Debits', value: `${cur} ${parsed.totalDebits.toFixed(2)}` },
      {
        label: 'Closing Balance',
        value: parsed.closingBalance ? `${cur} ${parsed.closingBalance.amount.toFixed(2)}` : 'N/A',
      },
    ];
  }, [parsed]);

  return (
    <BinaryConverterShell
      badge="SWIFT / IBAN Banking"
      title="SWIFT MT940 to CSV & Excel Converter"
      description="Parse European and international SWIFT MT940 (.sta, .mt940, .940) bank statements—including :61: lines, :86: remittance descriptions, and opening/closing balances—into CSV or Excel."
      accept=".sta,.mt940,.940,.txt"
      fileHint="Supports SEPA, Dutch, German, Swiss, and international SWIFT MT940 statement exports."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawText}
      onTextChange={setRawText}
      textInputPlaceholder={':20:STMT01\n:25:DE89370400440532013000\n:60F:C260301EUR12500,00\n:61:2603050305C2450,50NTRFNONREF\n:86:CLIENT PAYMENT'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawText.trim())}
      convertLabel="Parse MT940 Statement"
      isBusy={isBusy}
      canDownload={Boolean(tabular)}
      onDownload={handleDownloadCsv}
      downloadLabel={delimiter === '\t' ? 'Download .TSV' : 'Download .CSV'}
      copyText={tabular?.csvText || ''}
      metrics={metrics}
      previewText={tabular?.csvText || ''}
      previewTitle="Raw CSV Preview"
      warnings={parsed?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Corporate IBANs and SWIFT statements stay strictly inside your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="mt940-datefmt" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Date Format
          </label>
          <select
            id="mt940-datefmt"
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="iso">ISO (YYYY-MM-DD)</option>
            <option value="eu">European (DD/MM/YYYY)</option>
            <option value="us">US (MM/DD/YYYY)</option>
          </select>
        </div>

        <div>
          <label htmlFor="mt940-delim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            CSV Delimiter
          </label>
          <select
            id="mt940-delim"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;) — EU Excel</option>
            <option value={'\t'}>Tab (\t)</option>
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
            <input
              type="checkbox"
              checked={includeBom}
              onChange={(e) => setIncludeBom(e.target.checked)}
              className="h-4 w-4 accent-yellow-400"
            />
            <span>Include UTF-8 BOM</span>
          </label>
        </div>
      </div>

      {tabular && (
        <>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleDownloadExcel}
              disabled={isBusy}
              className="rounded-lg border border-yellow-400/60 bg-yellow-400/10 px-4 py-2 text-xs font-bold text-yellow-300 transition hover:bg-yellow-400/20"
            >
              Export as Excel (.XLSX)
            </button>
          </div>
          <DataPreviewTable
            headers={tabular.headers}
            rows={tabular.rows}
            title="Parsed MT940 Transactions"
          />
        </>
      )}
    </BinaryConverterShell>
  );
}
