'use client';

import { useMemo, useRef, useState } from 'react';
import { downloadBlob, readFileAsText } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  contactsToTabular,
  parseVcf,
  SAMPLE_VCF_TEXT,
  serializeCsv,
} from '@/lib/calendar-codecs';
import { exportRowsToExcel } from '@/lib/excel-helpers';

const MAX_PREVIEW_CHARS = 12000;

export default function VcfToCsvConverterClient() {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [inputMode, setInputMode] = useState('file');
  const [rawVcfText, setRawVcfText] = useState('');
  const [fileNames, setFileNames] = useState([]);
  const [preset, setPreset] = useState('standard');
  const [delimiter, setDelimiter] = useState(',');
  const [includeBom, setIncludeBom] = useState(true);

  const [parsedData, setParsedData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload one multi-contact .vcf file (or multiple individual .vcf files) to export CSV or Excel.'
  );

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setError('');
    try {
      const contents = await Promise.all(files.map((f) => readFileAsText(f)));
      const combined = contents.join('\r\n');
      setFileNames(files.map((f) => f.name));
      setRawVcfText(combined);
      const parsed = parseVcf(combined);
      setParsedData(parsed);
      setStatusMessage(
        `Parsed ${parsed.contacts.length.toLocaleString()} contact${parsed.contacts.length === 1 ? '' : 's'} from ${files.length} file${files.length === 1 ? '' : 's'}.`
      );
    } catch (err) {
      setParsedData(null);
      setError(err.message || 'Unable to parse vCard (.vcf) file.');
    }
  }

  function handleLoadSample() {
    try {
      setError('');
      setInputMode('text');
      setFileNames(['contacts-sample.vcf']);
      setRawVcfText(SAMPLE_VCF_TEXT);
      const parsed = parseVcf(SAMPLE_VCF_TEXT);
      setParsedData(parsed);
      setStatusMessage(
        `Loaded sample vCard with ${parsed.contacts.length} contacts (vCard 3.0 & 2.1 Quoted-Printable UTF-8).`
      );
    } catch (err) {
      setError(err.message || 'Failed to load sample vCard.');
    }
  }

  function handleClear() {
    setFileNames([]);
    setRawVcfText('');
    setParsedData(null);
    setError('');
    setStatusMessage(
      'Upload one multi-contact .vcf file (or multiple individual .vcf files) to export CSV or Excel.'
    );
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawVcfText.trim()) {
        throw new Error('Please upload a .vcf file or paste vCard content first.');
      }
      const parsed = parseVcf(rawVcfText);
      setParsedData(parsed);
      setStatusMessage(`Parsed ${parsed.contacts.length.toLocaleString()} contacts into table format.`);
    } catch (err) {
      setParsedData(null);
      setError(err.message || 'VCF to CSV conversion failed.');
    }
  }

  const tabularExport = useMemo(() => {
    if (!parsedData) return null;
    const tabular = contactsToTabular(parsedData.contacts, { preset });
    const csvText = serializeCsv(tabular.headers, tabular.rows, {
      delimiter,
      includeBom,
    });
    return { ...tabular, csvText };
  }, [parsedData, preset, delimiter, includeBom]);

  function handleDownloadCsv() {
    if (!tabularExport) return;
    const baseName = fileNames.length === 1 ? fileNames[0].replace(/\.(vcf|vcard)$/i, '') : 'contacts-export';
    const ext = delimiter === '\t' ? 'tsv' : 'csv';
    downloadBlob(tabularExport.csvText, `${baseName}.${ext}`, 'text/csv;charset=utf-8');
  }

  async function handleDownloadExcel() {
    if (!tabularExport) return;
    setIsBusy(true);
    setError('');
    try {
      const baseName = fileNames.length === 1 ? fileNames[0].replace(/\.(vcf|vcard)$/i, '') : 'contacts-export';
      await exportRowsToExcel(tabularExport.headers, tabularExport.rows, {
        sheetName: 'Contacts',
        filename: `${baseName}.xlsx`,
        bookType: 'xlsx',
      });
    } catch (err) {
      setError(err.message || 'Failed to export contacts to Excel.');
    } finally {
      setIsBusy(false);
    }
  }

  async function handleCopy() {
    if (!tabularExport?.csvText) return;
    try {
      await navigator.clipboard.writeText(tabularExport.csvText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  const metrics = useMemo(() => {
    if (!parsedData) return [];
    const withEmail = parsedData.contacts.filter((c) => Boolean(c.email)).length;
    const withPhone = parsedData.contacts.filter(
      (c) => Boolean(c.mobilePhone || c.workPhone || c.homePhone || c.otherPhone)
    ).length;
    const versions = Object.entries(parsedData.versionCounts)
      .map(([v, n]) => `v${v} (${n})`)
      .join(', ');
    return [
      { label: 'Contacts Parsed', value: parsedData.contacts.length.toLocaleString() },
      { label: 'With Email', value: withEmail.toLocaleString() },
      { label: 'With Phone', value: withPhone.toLocaleString() },
      { label: 'vCard Versions', value: versions || 'v3.0' },
    ];
  }, [parsedData]);

  const truncatedPreview =
    tabularExport?.csvText && tabularExport.csvText.length > MAX_PREVIEW_CHARS
      ? `${tabularExport.csvText.slice(0, MAX_PREVIEW_CHARS)}\n\n... [Preview truncated at ${MAX_PREVIEW_CHARS.toLocaleString()} characters. Download .CSV to save all contacts.]`
      : tabularExport?.csvText || '';

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(234,179,8,0.15)] md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
              Contacts &amp; Address Book
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              VCF to CSV &amp; Excel Converter
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              Convert Apple iCloud, Android, Google, and Outlook vCard (.vcf) address books into
              Google Contacts CSV, Outlook CSV, or Excel (.xlsx) spreadsheets privately in your
              browser.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-3.5 py-2 text-xs font-semibold text-yellow-300 transition hover:bg-yellow-500/20"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-700"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Input Mode Tabs */}
        <div className="mt-6 inline-flex rounded-lg border border-zinc-700 bg-zinc-900 p-1">
          <button
            type="button"
            onClick={() => setInputMode('file')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
              inputMode === 'file' ? 'bg-yellow-400 text-zinc-950' : 'text-zinc-300 hover:text-white'
            }`}
          >
            Upload .VCF File(s)
          </button>
          <button
            type="button"
            onClick={() => setInputMode('text')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
              inputMode === 'text' ? 'bg-yellow-400 text-zinc-950' : 'text-zinc-300 hover:text-white'
            }`}
          >
            Paste vCard Text
          </button>
        </div>

        {inputMode === 'file' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragActive(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              handleFiles(e.dataTransfer?.files);
            }}
            className={`mt-5 rounded-xl border-2 border-dashed p-6 text-center transition md:p-9 ${
              dragActive ? 'border-yellow-400 bg-yellow-500/10' : 'border-zinc-600 bg-zinc-900/70'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".vcf,.vcard"
              multiple
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
              aria-label="Upload VCF contact files"
            />
            <p className="text-base font-semibold text-zinc-100">
              {fileNames.length
                ? `Loaded ${fileNames.length} file${fileNames.length > 1 ? 's' : ''}: ${fileNames.slice(0, 3).join(', ')}${fileNames.length > 3 ? '...' : ''}`
                : 'Drop one or many .vcf / .vcard files here'}
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">
              Supports vCard 2.1 (Quoted-Printable UTF-8), 3.0, and 4.0 exports from iOS, Android, and macOS Contacts.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
            >
              Select .VCF File(s)
            </button>
          </div>
        ) : (
          <div className="mt-5">
            <label htmlFor="vcf-paste-input" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Paste vCard (.vcf) Content
            </label>
            <textarea
              id="vcf-paste-input"
              rows={8}
              value={rawVcfText}
              onChange={(e) => setRawVcfText(e.target.value)}
              placeholder={'BEGIN:VCARD\nVERSION:3.0\nFN:Jane Doe\nEMAIL:jane@example.com\nTEL;TYPE=CELL:+1-555-0100\nEND:VCARD'}
              spellCheck={false}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950/90 p-4 font-mono text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
            />
          </div>
        )}

        {/* Export Options */}
        <div className="mt-5 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="vcf-csv-preset" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Column Preset
              </label>
              <select
                id="vcf-csv-preset"
                value={preset}
                onChange={(e) => setPreset(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              >
                <option value="standard">Standard All-Fields CSV</option>
                <option value="google">Google Contacts Import CSV</option>
                <option value="outlook">Outlook Contacts Import CSV</option>
              </select>
            </div>

            <div>
              <label htmlFor="vcf-csv-delim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                CSV Delimiter
              </label>
              <select
                id="vcf-csv-delim"
                value={delimiter}
                onChange={(e) => setDelimiter(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              >
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;) — EU Excel</option>
                <option value={'\t'}>Tab (\t) — TSV</option>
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
                <span>Include UTF-8 BOM (Excel Accents)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleConvert}
            disabled={!rawVcfText.trim() || isBusy}
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Convert VCF to CSV
          </button>

          {tabularExport && (
            <>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="rounded-lg bg-yellow-400 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
              >
                {delimiter === '\t' ? 'Download .TSV' : 'Download .CSV'}
              </button>
              <button
                type="button"
                onClick={handleDownloadExcel}
                disabled={isBusy}
                className="rounded-lg border border-yellow-400/60 bg-yellow-400/10 px-5 py-2.5 text-sm font-bold text-yellow-300 transition hover:bg-yellow-400/20"
              >
                Download .XLSX
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700"
              >
                {copied ? 'Copied!' : 'Copy CSV'}
              </button>
            </>
          )}
        </div>

        {/* Status / Error */}
        <div
          role={error ? 'alert' : 'status'}
          className={`mt-5 rounded-lg border p-4 text-sm font-medium ${
            error
              ? 'border-red-500/40 bg-red-500/10 text-red-300'
              : 'border-zinc-700 bg-zinc-900 text-zinc-200'
          }`}
        >
          {error || statusMessage}
        </div>

        {/* Metrics */}
        {metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {m.label}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white">{m.value}</p>
              </div>
            ))}
          </div>
        )}

        {tabularExport && (
          <DataPreviewTable
            headers={tabularExport.headers}
            rows={tabularExport.rows}
            title="Parsed Contacts Preview"
          />
        )}

        {truncatedPreview && (
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Raw CSV Preview
            </p>
            <pre className="max-h-72 overflow-auto rounded-xl border border-zinc-700 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
              {truncatedPreview}
            </pre>
          </div>
        )}

        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          100% Secure: Your private address book and contact phone numbers never leave your browser.
        </div>
      </div>
    </section>
  );
}
