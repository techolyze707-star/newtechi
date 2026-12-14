'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  ofxTransactionsToTabular,
  parseOfxDocument,
  SAMPLE_OFX_TEXT,
  SAMPLE_QBO_TEXT,
  SAMPLE_QFX_TEXT,
} from '@/lib/accounting-codecs';
import { serializeCsv } from '@/lib/calendar-codecs';
import { exportRowsToExcel } from '@/lib/excel-helpers';

const FORMAT_INFO = {
  qbo: {
    badge: 'QuickBooks & Excel',
    title: 'QBO to CSV & Excel Converter',
    description:
      'Extract QuickBooks Web Connect (.qbo) bank and credit card statements into clean CSV or Excel (.xlsx) spreadsheets locally in your browser.',
    accept: '.qbo,.ofx,.qfx',
    fileHint: 'Supports QuickBooks .qbo (SGML & XML), Bank, and Credit Card statements.',
    sampleName: 'bank-statement.qbo',
    sampleText: SAMPLE_QBO_TEXT,
  },
  ofx: {
    badge: 'Open Financial Exchange',
    title: 'OFX to CSV & Excel Converter',
    description:
      'Convert Open Financial Exchange (.ofx) bank downloads into structured CSV or Excel (.xlsx) spreadsheets with Debit/Credit splits and zero uploads.',
    accept: '.ofx,.qbo,.qfx',
    fileHint: 'Supports OFX 1.x SGML and OFX 2.x XML banking & credit card files.',
    sampleName: 'bank-export.ofx',
    sampleText: SAMPLE_OFX_TEXT,
  },
  qfx: {
    badge: 'Quicken Web Connect',
    title: 'QFX to CSV & Excel Converter',
    description:
      'Convert Quicken (.qfx) Web Connect bank statements into Excel-ready CSV or .xlsx spreadsheets privately in your browser.',
    accept: '.qfx,.ofx,.qbo',
    fileHint: 'Supports Quicken .qfx checking, savings, and credit card exports.',
    sampleName: 'quicken-statement.qfx',
    sampleText: SAMPLE_QFX_TEXT,
  },
};

export default function OfxFamilyToCsvConverterClient({ variant = 'qbo' }) {
  const cfg = FORMAT_INFO[variant] || FORMAT_INFO.qbo;
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [dateFormat, setDateFormat] = useState('us');
  const [delimiter, setDelimiter] = useState(',');
  const [includeBom, setIncludeBom] = useState(true);

  const [parsed, setParsed] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    `Upload a .${variant} file or paste statement content to export CSV or Excel.`
  );

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawText(text);
      const res = parseOfxDocument(text);
      setParsed(res);
      setStatusMessage(
        `Parsed ${res.transactionCount.toLocaleString()} transactions from ${file.name}.`
      );
    } catch (err) {
      setParsed(null);
      setError(err.message || `Failed to parse .${variant} file.`);
    }
  }

  function handleLoadSample() {
    try {
      setError('');
      setInputMode('text');
      setSelectedFile({ name: cfg.sampleName, size: cfg.sampleText.length });
      setRawText(cfg.sampleText);
      const res = parseOfxDocument(cfg.sampleText);
      setParsed(res);
      setStatusMessage(
        `Loaded sample ${variant.toUpperCase()} statement (${res.transactionCount} transactions).`
      );
    } catch (err) {
      setError(err.message || 'Failed to load sample statement.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setRawText('');
    setParsed(null);
    setError('');
    setStatusMessage(`Upload a .${variant} file or paste statement content to export CSV or Excel.`);
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawText.trim()) {
        throw new Error(`Please upload a .${variant} file or paste its content first.`);
      }
      const res = parseOfxDocument(rawText);
      setParsed(res);
      setStatusMessage(`Extracted ${res.transactionCount.toLocaleString()} transactions.`);
    } catch (err) {
      setParsed(null);
      setError(err.message || 'Parsing failed.');
    }
  }

  const tabular = useMemo(() => {
    if (!parsed) return null;
    const t = ofxTransactionsToTabular(parsed, { dateFormat });
    const csvText = serializeCsv(t.headers, t.rows, { delimiter, includeBom });
    return { ...t, csvText };
  }, [parsed, dateFormat, delimiter, includeBom]);

  function handleDownloadCsv() {
    if (!tabular) return;
    const baseName = (selectedFile?.name || `${variant}-statement`).replace(/\.(qbo|ofx|qfx)$/i, '');
    const ext = delimiter === '\t' ? 'tsv' : 'csv';
    downloadBlob(tabular.csvText, `${baseName}.${ext}`, 'text/csv;charset=utf-8');
  }

  async function handleDownloadExcel() {
    if (!tabular || !parsed) return;
    setIsBusy(true);
    setError('');
    try {
      const baseName = (selectedFile?.name || `${variant}-statement`).replace(/\.(qbo|ofx|qfx)$/i, '');
      await exportRowsToExcel(tabular.headers, tabular.rows, {
        sheetName: 'Transactions',
        filename: `${baseName}.xlsx`,
        summaryRows: [
          ['Statement Metric', 'Value'],
          ['Source Format', variant.toUpperCase()],
          ['Account Type', parsed.meta.acctType],
          ['Currency', parsed.meta.currency],
          ['Transactions', parsed.transactionCount],
          ['Total Credits', parsed.totalCredits.toFixed(2)],
          ['Total Debits', parsed.totalDebits.toFixed(2)],
          ['Net Flow', parsed.netFlow.toFixed(2)],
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
    const cur = parsed.meta.currency || 'USD';
    return [
      { label: 'Transactions', value: parsed.transactionCount.toLocaleString() },
      { label: 'Total Credits', value: `${cur} ${parsed.totalCredits.toFixed(2)}` },
      { label: 'Total Debits', value: `${cur} ${parsed.totalDebits.toFixed(2)}` },
      { label: 'Account Type', value: parsed.meta.acctType },
    ];
  }, [parsed]);

  return (
    <BinaryConverterShell
      badge={cfg.badge}
      title={cfg.title}
      description={cfg.description}
      accept={cfg.accept}
      fileHint={cfg.fileHint}
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawText}
      onTextChange={setRawText}
      textInputPlaceholder={'OFXHEADER:100\n<OFX>\n...\n</OFX>'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawText.trim())}
      convertLabel={`Parse ${variant.toUpperCase()} Statement`}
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
      trustText="100% Secure: Sensitive bank statements and account numbers never leave your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ofx-date-fmt" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Date Format
          </label>
          <select
            id="ofx-date-fmt"
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="us">US (MM/DD/YYYY)</option>
            <option value="iso">ISO (YYYY-MM-DD)</option>
            <option value="eu">European (DD/MM/YYYY)</option>
          </select>
        </div>

        <div>
          <label htmlFor="ofx-delim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            CSV Delimiter
          </label>
          <select
            id="ofx-delim"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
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
            title="Parsed Bank Transactions"
          />
        </>
      )}
    </BinaryConverterShell>
  );
}
