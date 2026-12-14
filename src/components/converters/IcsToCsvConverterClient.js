'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  eventsToFlatRows,
  ICS_EXPORT_COLUMNS,
  parseIcs,
  SAMPLE_ICS_TEXT,
  serializeCsv,
} from '@/lib/calendar-codecs';

const ESSENTIAL_KEYS = ICS_EXPORT_COLUMNS.filter((c) => c.essential).map((c) => c.key);
const ALL_KEYS = ICS_EXPORT_COLUMNS.map((c) => c.key);

export default function IcsToCsvConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawIcsText, setRawIcsText] = useState('');
  const [delimiter, setDelimiter] = useState(',');
  const [dateFormat, setDateFormat] = useState('iso');
  const [includeBom, setIncludeBom] = useState(true);
  const [selectedColumns, setSelectedColumns] = useState(ESSENTIAL_KEYS);

  const [parsedData, setParsedData] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload an .ics / .ical calendar file or paste raw iCalendar text to convert to CSV.'
  );

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawIcsText(text);
      const parsed = parseIcs(text);
      setParsedData(parsed);
      setStatusMessage(
        `Parsed ${parsed.events.length.toLocaleString()} events from ${file.name}. Ready to export CSV.`
      );
    } catch (err) {
      setParsedData(null);
      setError(err.message || 'Failed to parse ICS file.');
    }
  }

  function handleLoadSample() {
    try {
      setError('');
      setInputMode('text');
      setSelectedFile({ name: 'team-sprint-schedule.ics', size: SAMPLE_ICS_TEXT.length });
      setRawIcsText(SAMPLE_ICS_TEXT);
      const parsed = parseIcs(SAMPLE_ICS_TEXT);
      setParsedData(parsed);
      setStatusMessage(
        `Loaded sample calendar (${parsed.events.length} events). Adjust columns or download CSV.`
      );
    } catch (err) {
      setError(err.message || 'Failed to load sample ICS.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setRawIcsText('');
    setParsedData(null);
    setError('');
    setStatusMessage(
      'Upload an .ics / .ical calendar file or paste raw iCalendar text to convert to CSV.'
    );
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawIcsText.trim()) {
        throw new Error('Please upload an .ics file or paste iCalendar content first.');
      }
      const parsed = parseIcs(rawIcsText);
      setParsedData(parsed);
      setStatusMessage(
        `Converted ${parsed.events.length.toLocaleString()} VEVENT records into CSV.`
      );
    } catch (err) {
      setParsedData(null);
      setError(err.message || 'ICS to CSV conversion failed.');
    }
  }

  function toggleColumn(key) {
    setSelectedColumns((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== key);
      }
      return ALL_KEYS.filter((k) => prev.includes(k) || k === key);
    });
  }

  const exportOutput = useMemo(() => {
    if (!parsedData) return null;
    const flat = eventsToFlatRows(parsedData.events, {
      dateFormat,
      columns: selectedColumns,
    });
    const csvText = serializeCsv(flat.headers, flat.rows, {
      delimiter,
      includeBom,
    });
    return { ...flat, csvText };
  }, [parsedData, dateFormat, selectedColumns, delimiter, includeBom]);

  function handleDownload() {
    if (!exportOutput) return;
    const baseName = (selectedFile?.name || 'calendar-events').replace(/\.(ics|ical|ifb)$/i, '');
    const ext = delimiter === '\t' ? 'tsv' : 'csv';
    downloadBlob(exportOutput.csvText, `${baseName}.${ext}`, 'text/csv;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!parsedData) return [];
    const allDayCount = parsedData.events.filter((e) => e.allDay).length;
    const recurringCount = parsedData.events.filter((e) => Boolean(e.rrule)).length;
    return [
      { label: 'Events Parsed', value: parsedData.events.length.toLocaleString() },
      { label: 'All-Day Events', value: allDayCount.toLocaleString() },
      { label: 'Recurring Events', value: recurringCount.toLocaleString() },
      { label: 'CSV Columns', value: selectedColumns.length.toLocaleString() },
    ];
  }, [parsedData, selectedColumns.length]);

  return (
    <BinaryConverterShell
      badge="Calendar & Schedule Suite"
      title="ICS to CSV Converter"
      description="Extract VEVENT blocks from Google Calendar, Apple Calendar, and Outlook .ics files into clean, Excel-ready CSV spreadsheets locally in your browser."
      accept=".ics,.ical,.ifb"
      fileHint="Supports RFC 5545 .ics, .ical, and .ifb calendar exports of any size."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawIcsText}
      onTextChange={setRawIcsText}
      textInputPlaceholder={'BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:Team Sync\nDTSTART:20260316T093000Z\nDTEND:20260316T103000Z\nEND:VEVENT\nEND:VCALENDAR'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawIcsText.trim())}
      convertLabel="Convert ICS to CSV"
      canDownload={Boolean(exportOutput)}
      onDownload={handleDownload}
      downloadLabel={delimiter === '\t' ? 'Download .TSV' : 'Download .CSV'}
      copyText={exportOutput?.csvText || ''}
      metrics={metrics}
      previewText={exportOutput?.csvText || ''}
      previewTitle="Raw CSV Output Preview"
      warnings={parsedData?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Your calendar schedules and private event notes never leave your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ics-csv-delim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            CSV Delimiter
          </label>
          <select
            id="ics-csv-delim"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value=",">Comma (,) — Standard CSV</option>
            <option value=";">Semicolon (;) — EU Excel</option>
            <option value={'\t'}>Tab (\t) — TSV</option>
          </select>
        </div>

        <div>
          <label htmlFor="ics-csv-datefmt" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Date Format
          </label>
          <select
            id="ics-csv-datefmt"
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="iso">ISO (YYYY-MM-DD)</option>
            <option value="us">US (MM/DD/YYYY)</option>
            <option value="eu">European (DD/MM/YYYY)</option>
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

      <div className="mt-4 border-t border-zinc-800 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Export Columns ({selectedColumns.length} selected)
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSelectedColumns(ESSENTIAL_KEYS)}
              className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:bg-zinc-700"
            >
              Essential Fields
            </button>
            <button
              type="button"
              onClick={() => setSelectedColumns(ALL_KEYS)}
              className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:bg-zinc-700"
            >
              Select All ({ALL_KEYS.length})
            </button>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {ALL_KEYS.map((key) => {
            const active = selectedColumns.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleColumn(key)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-yellow-400/70 bg-yellow-400/15 text-yellow-200'
                    : 'border-zinc-700 bg-zinc-800/70 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {exportOutput && (
        <DataPreviewTable
          headers={exportOutput.headers}
          rows={exportOutput.rows}
          title="Calendar Table Preview"
        />
      )}
    </BinaryConverterShell>
  );
}
