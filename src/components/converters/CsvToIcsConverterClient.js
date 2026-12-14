'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  autoMapEventHeaders,
  COMMON_TIMEZONES,
  eventsToIcs,
  parseCsv,
  SAMPLE_EVENTS_CSV,
} from '@/lib/calendar-codecs';

const FIELD_DEFINITIONS = [
  { key: 'title', label: 'Event Title', required: true },
  { key: 'startDate', label: 'Start Date', required: true },
  { key: 'startTime', label: 'Start Time (Optional)', required: false },
  { key: 'endDate', label: 'End Date (Optional)', required: false },
  { key: 'endTime', label: 'End Time (Optional)', required: false },
  { key: 'allDay', label: 'All-Day Flag (Optional)', required: false },
  { key: 'description', label: 'Description (Optional)', required: false },
  { key: 'location', label: 'Location (Optional)', required: false },
];

export default function CsvToIcsConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [mapping, setMapping] = useState({});
  const [calName, setCalName] = useState('Imported CSV Calendar');
  const [timezone, setTimezone] = useState('UTC');
  const [defaultDuration, setDefaultDuration] = useState(60);

  const [icsResult, setIcsResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a .csv file to map columns and convert bulk events to iCalendar (.ics).'
  );

  function loadParsedCsv(csvText, fileObj) {
    const parsed = parseCsv(csvText);
    setSelectedFile(fileObj);
    setHeaders(parsed.headers);
    setRows(parsed.rows);
    setMapping(autoMapEventHeaders(parsed.headers));
    setIcsResult(null);
    setError('');
    setStatusMessage(
      `CSV parsed successfully (${parsed.rows.length.toLocaleString()} rows detected). Review column mapping and generate your .ics file.`
    );
  }

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      loadParsedCsv(text, file);
    } catch (err) {
      setHeaders([]);
      setRows([]);
      setIcsResult(null);
      setError(err.message || 'Unable to parse CSV file.');
    }
  }

  function handleLoadSample() {
    try {
      loadParsedCsv(SAMPLE_EVENTS_CSV, {
        name: 'sample-events.csv',
        size: SAMPLE_EVENTS_CSV.length,
      });
    } catch (err) {
      setError(err.message || 'Failed to load sample CSV.');
    }
  }

  function handleDownloadTemplate() {
    downloadBlob(SAMPLE_EVENTS_CSV, 'techolyze-events-template.csv', 'text/csv;charset=utf-8');
  }

  function handleClear() {
    setSelectedFile(null);
    setHeaders([]);
    setRows([]);
    setMapping({});
    setIcsResult(null);
    setError('');
    setStatusMessage(
      'Upload a .csv file to map columns and convert bulk events to iCalendar (.ics).'
    );
  }

  function handleConvert() {
    if (!rows.length) return;
    setError('');
    try {
      if (!mapping.startDate) {
        throw new Error('Please map the Start Date column before generating ICS.');
      }
      if (!mapping.title) {
        throw new Error('Please map the Event Title column before generating ICS.');
      }

      const normalizedEvents = rows.map((row) => ({
        summary: row[mapping.title] ?? '',
        startDate: row[mapping.startDate] ?? '',
        startTime: mapping.startTime ? row[mapping.startTime] ?? '' : '',
        endDate: mapping.endDate ? row[mapping.endDate] ?? '' : '',
        endTime: mapping.endTime ? row[mapping.endTime] ?? '' : '',
        allDay: mapping.allDay ? row[mapping.allDay] ?? '' : '',
        description: mapping.description ? row[mapping.description] ?? '' : '',
        location: mapping.location ? row[mapping.location] ?? '' : '',
      }));

      const res = eventsToIcs(normalizedEvents, {
        calName,
        prodId: '-//Techolyze//CSV to ICS Converter//EN',
        timezone,
        defaultDurationMinutes: defaultDuration,
      });

      setIcsResult(res);
      setStatusMessage(
        `ICS file generated successfully (${res.eventCount.toLocaleString()} events${res.skippedCount ? `, ${res.skippedCount} skipped` : ''}). Download your .ics file below.`
      );
    } catch (err) {
      setIcsResult(null);
      setError(err.message || 'Failed to generate ICS file.');
    }
  }

  function handleDownload() {
    if (!icsResult) return;
    const outputName = selectedFile?.name
      ? selectedFile.name.replace(/\.(csv|tsv|txt)$/i, '')
      : 'calendar-events';
    downloadBlob(icsResult.text, `${outputName}.ics`, 'text/calendar;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!icsResult) return [];
    return [
      { label: 'Events Generated', value: icsResult.eventCount.toLocaleString() },
      { label: 'Skipped Rows', value: icsResult.skippedCount.toLocaleString() },
      { label: 'Timezone Mode', value: timezone },
      { label: 'ICS Size', value: `${icsResult.text.length.toLocaleString()} B` },
    ];
  }, [icsResult, timezone]);

  return (
    <BinaryConverterShell
      badge="Calendar & Schedule Suite"
      title="CSV to ICS File Converter"
      description="Convert bulk event spreadsheets into iCalendar (.ics) format for Google Calendar, Outlook, and Apple Calendar locally in your browser without uploading your data."
      accept=".csv,.tsv,.txt"
      fileHint="Supports comma, semicolon, and tab-delimited CSV files with custom column headers."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={rows.length > 0}
      convertLabel="Generate ICS File"
      canDownload={Boolean(icsResult)}
      onDownload={handleDownload}
      downloadLabel="Download .ICS"
      copyText={icsResult?.text || ''}
      metrics={metrics}
      previewText={icsResult?.text || ''}
      previewTitle="Generated .ICS Preview"
      warnings={icsResult?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Your calendar data never leaves your browser."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <p className="text-xs text-zinc-400">
          Need a ready-to-import CSV example? Download our sample template.
        </p>
        <button
          type="button"
          onClick={handleDownloadTemplate}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
        >
          Download CSV Template
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="csv-ics-calname" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Calendar Name
          </label>
          <input
            id="csv-ics-calname"
            type="text"
            value={calName}
            onChange={(e) => setCalName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="csv-ics-tz" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Output Timezone
          </label>
          <select
            id="csv-ics-tz"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            {COMMON_TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="csv-ics-dur" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Default Duration (Min)
          </label>
          <input
            id="csv-ics-dur"
            type="number"
            min={5}
            max={1440}
            value={defaultDuration}
            onChange={(e) => setDefaultDuration(Math.max(5, Number.parseInt(e.target.value || '60', 10) || 60))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>
      </div>

      {headers.length > 0 && (
        <>
          <div className="mt-5 border-t border-zinc-800 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Step 2: Map Your CSV Columns ({headers.length} headers detected)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FIELD_DEFINITIONS.map((field) => (
                <label key={field.key} className="block text-xs font-semibold text-zinc-300">
                  {field.label} {field.required && <span className="text-yellow-400">*</span>}
                  <select
                    value={mapping[field.key] || ''}
                    onChange={(event) =>
                      setMapping((prev) => ({ ...prev, [field.key]: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-sm font-normal text-zinc-100"
                  >
                    <option value="">-- Skip / Not Mapped --</option>
                    {headers.map((header) => (
                      <option key={`${field.key}-${header}`} value={header}>
                        {header}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          <DataPreviewTable
            headers={headers}
            rows={rows}
            title="Uploaded CSV Preview"
            maxRows={10}
          />
        </>
      )}
    </BinaryConverterShell>
  );
}
