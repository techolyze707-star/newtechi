'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  COMMON_TIMEZONES,
  eventsToFlatRows,
  jsonToIcs,
  SAMPLE_GOOGLE_CAL_JSON,
  SAMPLE_JSON_EVENTS,
} from '@/lib/calendar-codecs';

export default function JsonToIcsConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawJsonText, setRawJsonText] = useState('');
  const [calName, setCalName] = useState('JSON Calendar');
  const [timezone, setTimezone] = useState('UTC');
  const [defaultDuration, setDefaultDuration] = useState(60);

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a .json file or paste JSON (Event Array, FullCalendar, Google Calendar API, or RFC 7265 jCal).'
  );

  function runConversion(text, fileName = '') {
    const res = jsonToIcs(text, {
      calName,
      timezone,
      defaultDurationMinutes: defaultDuration,
    });
    setResult(res);
    setStatusMessage(
      `Detected ${res.detectedFormat}. Generated ${res.eventCount.toLocaleString()} events${fileName ? ` from ${fileName}` : ''}.`
    );
  }

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawJsonText(text);
      runConversion(text, file.name);
    } catch (err) {
      setResult(null);
      setError(err.message || 'Failed to parse JSON file.');
    }
  }

  function handleLoadSample(variant = 'standard') {
    try {
      setError('');
      setInputMode('text');
      const payload = variant === 'google' ? SAMPLE_GOOGLE_CAL_JSON : SAMPLE_JSON_EVENTS;
      const name = variant === 'google' ? 'google-calendar-api.json' : 'events-array.json';
      setSelectedFile({ name, size: payload.length });
      setRawJsonText(payload);
      runConversion(payload, name);
    } catch (err) {
      setError(err.message || 'Failed to load sample JSON.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setRawJsonText('');
    setResult(null);
    setError('');
    setStatusMessage(
      'Upload a .json file or paste JSON (Event Array, FullCalendar, Google Calendar API, or RFC 7265 jCal).'
    );
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawJsonText.trim()) {
        throw new Error('Please upload a .json file or paste JSON content first.');
      }
      runConversion(rawJsonText);
    } catch (err) {
      setResult(null);
      setError(err.message || 'JSON to ICS conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'json-calendar').replace(/\.json$/i, '');
    downloadBlob(result.text, `${baseName}.ics`, 'text/calendar;charset=utf-8');
  }

  const previewTable = useMemo(() => {
    if (!result?.events?.length) return null;
    return eventsToFlatRows(result.events, {
      columns: ['Title', 'Start Date', 'Start Time', 'End Date', 'End Time', 'All Day', 'Location'],
    });
  }, [result]);

  const metrics = useMemo(() => {
    if (!result) return [];
    return [
      { label: 'Detected Schema', value: result.detectedFormat },
      { label: 'Events Generated', value: result.eventCount.toLocaleString() },
      { label: 'Skipped Items', value: result.skippedCount.toLocaleString() },
      { label: 'ICS Size', value: `${result.text.length.toLocaleString()} B` },
    ];
  }, [result]);

  return (
    <BinaryConverterShell
      badge="Developer Calendar API"
      title="JSON to ICS Converter"
      description="Auto-detect and convert JSON event arrays, Google Calendar API v3 responses, FullCalendar feeds, and RFC 7265 jCal into valid RFC 5545 .ics calendar files."
      accept=".json"
      fileHint="Supports Standard Arrays, { events: [...] }, Google Calendar { items: [...] }, FullCalendar, and jCal."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawJsonText}
      onTextChange={setRawJsonText}
      textInputPlaceholder={'[\n  {\n    "title": "Product Launch",\n    "start": "2026-04-06T10:00:00Z",\n    "end": "2026-04-06T11:30:00Z",\n    "location": "Main Auditorium"\n  }\n]'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={() => handleLoadSample('standard')}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawJsonText.trim())}
      convertLabel="Convert JSON to ICS"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .ICS"
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated .ICS Preview"
      warnings={result?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: API payloads and event JSON stay entirely inside your browser."
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
        <p className="text-xs text-zinc-400">Quick Sample Presets:</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleLoadSample('standard')}
            className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
          >
            Standard Event Array
          </button>
          <button
            type="button"
            onClick={() => handleLoadSample('google')}
            className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
          >
            Google Calendar API JSON
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="json-ics-calname" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Calendar Name
          </label>
          <input
            id="json-ics-calname"
            type="text"
            value={calName}
            onChange={(e) => setCalName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="json-ics-tz" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Output Timezone
          </label>
          <select
            id="json-ics-tz"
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
          <label htmlFor="json-ics-dur" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Default Duration (Min)
          </label>
          <input
            id="json-ics-dur"
            type="number"
            min={5}
            max={1440}
            value={defaultDuration}
            onChange={(e) => setDefaultDuration(Math.max(5, Number.parseInt(e.target.value || '60', 10) || 60))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>
      </div>

      {previewTable && (
        <DataPreviewTable
          headers={previewTable.headers}
          rows={previewTable.rows}
          title="Parsed Events Preview"
        />
      )}
    </BinaryConverterShell>
  );
}
