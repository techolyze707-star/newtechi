'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import { icsToJson, SAMPLE_ICS_TEXT } from '@/lib/calendar-codecs';

export default function IcsToJsonConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawIcsText, setRawIcsText] = useState('');
  const [format, setFormat] = useState('standard');
  const [indent, setIndent] = useState(2);
  const [includeEmpty, setIncludeEmpty] = useState(false);

  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload an .ics file or paste iCalendar data to extract structured JSON, FullCalendar, or RFC 7265 jCal.'
  );

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawIcsText(text);
      const res = icsToJson(text, { format, indent, includeEmpty });
      setIsReady(true);
      setStatusMessage(
        `Converted ${res.eventCount.toLocaleString()} events from ${file.name} to JSON.`
      );
    } catch (err) {
      setIsReady(false);
      setError(err.message || 'Failed to parse ICS file.');
    }
  }

  function handleLoadSample() {
    setError('');
    setInputMode('text');
    setSelectedFile({ name: 'team-sprint-schedule.ics', size: SAMPLE_ICS_TEXT.length });
    setRawIcsText(SAMPLE_ICS_TEXT);
    setIsReady(true);
    setStatusMessage('Loaded sample ICS calendar. Switch JSON schemas below or download.');
  }

  function handleClear() {
    setSelectedFile(null);
    setRawIcsText('');
    setIsReady(false);
    setError('');
    setStatusMessage(
      'Upload an .ics file or paste iCalendar data to extract structured JSON, FullCalendar, or RFC 7265 jCal.'
    );
  }

  function handleConvert() {
    try {
      setError('');
      if (!rawIcsText.trim()) {
        throw new Error('Please upload an .ics file or paste iCalendar content first.');
      }
      const res = icsToJson(rawIcsText, { format, indent, includeEmpty });
      setIsReady(true);
      setStatusMessage(`Converted ${res.eventCount.toLocaleString()} VEVENT blocks to JSON.`);
    } catch (err) {
      setIsReady(false);
      setError(err.message || 'ICS to JSON conversion failed.');
    }
  }

  const jsonResult = useMemo(() => {
    if (!isReady || !rawIcsText.trim()) return null;
    try {
      return icsToJson(rawIcsText, { format, indent, includeEmpty });
    } catch {
      return null;
    }
  }, [isReady, rawIcsText, format, indent, includeEmpty]);

  function handleDownload() {
    if (!jsonResult) return;
    const baseName = (selectedFile?.name || 'calendar-events').replace(/\.(ics|ical|ifb)$/i, '');
    downloadBlob(jsonResult.text, `${baseName}.json`, 'application/json;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!jsonResult) return [];
    return [
      { label: 'Events', value: jsonResult.eventCount.toLocaleString() },
      { label: 'Recurring', value: jsonResult.recurringCount.toLocaleString() },
      { label: 'Attendees', value: jsonResult.attendeeCount.toLocaleString() },
      { label: 'JSON Size', value: `${jsonResult.text.length.toLocaleString()} B` },
    ];
  }, [jsonResult]);

  return (
    <BinaryConverterShell
      badge="Developer Calendar API"
      title="ICS to JSON Converter"
      description="Parse RFC 5545 iCalendar (.ics) schedules into clean Standard JSON, FullCalendar event feeds, or RFC 7265 jCal arrays directly in your browser."
      accept=".ics,.ical,.ifb"
      fileHint="Preserves DTSTART, DTEND, TZID, RRULE recurrence rules, attendees, organizer, and categories."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawIcsText}
      onTextChange={(val) => {
        setRawIcsText(val);
        setIsReady(false);
      }}
      textInputPlaceholder={'BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:API Release\nDTSTART:20260401T140000Z\nDTEND:20260401T150000Z\nEND:VEVENT\nEND:VCALENDAR'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawIcsText.trim())}
      convertLabel="Convert ICS to JSON"
      canDownload={Boolean(jsonResult)}
      onDownload={handleDownload}
      downloadLabel="Download .JSON"
      copyText={jsonResult?.text || ''}
      metrics={metrics}
      previewText={jsonResult?.text || ''}
      previewTitle="Generated JSON Output"
      warnings={jsonResult?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: All ICS parsing and JSON serialization execute locally in JavaScript."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ics-json-schema" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Output JSON Schema
          </label>
          <select
            id="ics-json-schema"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="standard">Standard Calendar Object</option>
            <option value="events-array">Events Array ([ ... ])</option>
            <option value="fullcalendar">FullCalendar Event Feed</option>
            <option value="jcal">RFC 7265 jCal Standard</option>
          </select>
        </div>

        <div>
          <label htmlFor="ics-json-indent" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Formatting / Indentation
          </label>
          <select
            id="ics-json-indent"
            value={indent}
            onChange={(e) => setIndent(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={2}>Pretty (2 Spaces)</option>
            <option value={4}>Pretty (4 Spaces)</option>
            <option value={0}>Minified (Single Line)</option>
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
            <input
              type="checkbox"
              checked={includeEmpty}
              onChange={(e) => setIncludeEmpty(e.target.checked)}
              className="h-4 w-4 accent-yellow-400"
            />
            <span>Include Empty Fields</span>
          </label>
        </div>
      </div>
    </BinaryConverterShell>
  );
}
