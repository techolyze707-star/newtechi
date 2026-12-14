'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, { downloadBlob } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  autoMapEventHeaders,
  COMMON_TIMEZONES,
  eventsToIcs,
  SAMPLE_EVENTS_TABLE,
} from '@/lib/calendar-codecs';
import { downloadSampleExcelTemplate, readSpreadsheetFile } from '@/lib/excel-helpers';

const MAPPING_FIELDS = [
  { key: 'title', label: 'Event Title', required: true },
  { key: 'startDate', label: 'Start Date', required: true },
  { key: 'startTime', label: 'Start Time (Optional)', required: false },
  { key: 'endDate', label: 'End Date (Optional)', required: false },
  { key: 'endTime', label: 'End Time (Optional)', required: false },
  { key: 'allDay', label: 'All-Day Flag (Optional)', required: false },
  { key: 'location', label: 'Location (Optional)', required: false },
  { key: 'description', label: 'Description (Optional)', required: false },
  { key: 'categories', label: 'Categories (Optional)', required: false },
  { key: 'url', label: 'Event URL (Optional)', required: false },
];

export default function ExcelToIcsConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [sheetsData, setSheetsData] = useState(null);
  const [activeSheet, setActiveSheet] = useState('');
  const [mapping, setMapping] = useState({});
  const [calName, setCalName] = useState('Excel Schedule');
  const [timezone, setTimezone] = useState('UTC');
  const [defaultDuration, setDefaultDuration] = useState(60);

  const [icsResult, setIcsResult] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload an .xlsx, .xls, .ods, or .csv spreadsheet to map columns and export an .ics calendar.'
  );

  const currentSheetObj = useMemo(() => {
    if (!sheetsData || !activeSheet) return null;
    return sheetsData.sheets[activeSheet] || null;
  }, [sheetsData, activeSheet]);

  function applySheet(sheetName, sheetsMap) {
    const target = sheetsMap[sheetName];
    if (!target) return;
    setActiveSheet(sheetName);
    setMapping(autoMapEventHeaders(target.headers));
    setIcsResult(null);
  }

  async function handleFileSelected(file) {
    setIsBusy(true);
    setError('');
    setIcsResult(null);
    try {
      const parsed = await readSpreadsheetFile(file);
      setSelectedFile(file);
      setSheetsData(parsed);
      const firstSheet = parsed.sheetNames[0];
      applySheet(firstSheet, parsed.sheets);
      const count = parsed.sheets[firstSheet].rows.length;
      setStatusMessage(
        `Loaded ${file.name} (${parsed.sheetNames.length} sheet${parsed.sheetNames.length > 1 ? 's' : ''}, ${count} rows in "${firstSheet}"). Review column mapping and convert.`
      );
    } catch (err) {
      setSheetsData(null);
      setActiveSheet('');
      setError(err.message || 'Unable to read Excel spreadsheet.');
    } finally {
      setIsBusy(false);
    }
  }

  function handleLoadSample() {
    setError('');
    setIcsResult(null);
    setSelectedFile({ name: 'sample-schedule.xlsx', size: 8420 });
    const sampleSheets = {
      sheetNames: ['Events'],
      sheets: { Events: SAMPLE_EVENTS_TABLE },
    };
    setSheetsData(sampleSheets);
    applySheet('Events', sampleSheets.sheets);
    setStatusMessage('Loaded sample 3-event Excel schedule. Click "Convert Excel to ICS" to generate.');
  }

  async function handleDownloadTemplate() {
    try {
      await downloadSampleExcelTemplate(
        SAMPLE_EVENTS_TABLE.headers,
        SAMPLE_EVENTS_TABLE.rows,
        'techolyze-schedule-template.xlsx',
        'Events'
      );
    } catch (err) {
      setError(err.message || 'Failed to generate Excel template.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setSheetsData(null);
    setActiveSheet('');
    setMapping({});
    setIcsResult(null);
    setError('');
    setStatusMessage(
      'Upload an .xlsx, .xls, .ods, or .csv spreadsheet to map columns and export an .ics calendar.'
    );
  }

  function handleConvert() {
    if (!currentSheetObj) return;
    setError('');
    try {
      if (!mapping.startDate) {
        throw new Error('Please map the Start Date column before generating the ICS file.');
      }
      if (!mapping.title) {
        throw new Error('Please map the Event Title column before generating the ICS file.');
      }

      const normalizedEvents = currentSheetObj.rows.map((row) => ({
        summary: row[mapping.title] ?? '',
        startDate: row[mapping.startDate] ?? '',
        startTime: mapping.startTime ? row[mapping.startTime] ?? '' : '',
        endDate: mapping.endDate ? row[mapping.endDate] ?? '' : '',
        endTime: mapping.endTime ? row[mapping.endTime] ?? '' : '',
        allDay: mapping.allDay ? row[mapping.allDay] ?? '' : '',
        location: mapping.location ? row[mapping.location] ?? '' : '',
        description: mapping.description ? row[mapping.description] ?? '' : '',
        categories: mapping.categories ? row[mapping.categories] ?? '' : '',
        url: mapping.url ? row[mapping.url] ?? '' : '',
      }));

      const res = eventsToIcs(normalizedEvents, {
        calName,
        prodId: '-//Techolyze//Excel to ICS Converter//EN',
        timezone,
        defaultDurationMinutes: defaultDuration,
      });

      setIcsResult(res);
      setStatusMessage(
        `Generated ${res.eventCount.toLocaleString()} calendar events from "${activeSheet}"${res.skippedCount ? ` (${res.skippedCount} skipped)` : ''}.`
      );
    } catch (err) {
      setIcsResult(null);
      setError(err.message || 'Excel to ICS conversion failed.');
    }
  }

  function handleDownload() {
    if (!icsResult) return;
    const baseName = (selectedFile?.name || 'excel-calendar').replace(/\.(xlsx|xls|ods|csv)$/i, '');
    downloadBlob(icsResult.text, `${baseName}.ics`, 'text/calendar;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!icsResult) return [];
    return [
      { label: 'Events Generated', value: icsResult.eventCount.toLocaleString() },
      { label: 'Rows Skipped', value: icsResult.skippedCount.toLocaleString() },
      { label: 'Active Sheet', value: activeSheet || 'Events' },
      { label: 'ICS Size', value: `${icsResult.text.length.toLocaleString()} B` },
    ];
  }, [icsResult, activeSheet]);

  return (
    <BinaryConverterShell
      badge="Excel Calendar Import"
      title="Excel (.xlsx) to ICS Converter"
      description="Convert Microsoft Excel (.xlsx, .xls, .ods) event schedules directly into RFC 5545 iCalendar (.ics) files for Google Calendar, Outlook, and Apple Calendar—no CSV conversion step needed."
      accept=".xlsx,.xls,.ods,.csv"
      fileHint="Supports multi-sheet Excel workbooks (.xlsx / .xls), OpenDocument (.ods), and CSV."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(currentSheetObj)}
      convertLabel="Convert Excel to ICS"
      isBusy={isBusy}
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
      trustText="100% Secure: SheetJS parses your Excel workbook locally in your browser. Zero server uploads."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <p className="text-xs text-zinc-400">
          Need a clean starting spreadsheet? Download a pre-formatted Excel template.
        </p>
        <button
          type="button"
          onClick={handleDownloadTemplate}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
        >
          Download .XLSX Template
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sheetsData && sheetsData.sheetNames.length > 1 && (
          <div>
            <label htmlFor="xlsx-sheet-select" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Worksheet
            </label>
            <select
              id="xlsx-sheet-select"
              value={activeSheet}
              onChange={(e) => applySheet(e.target.value, sheetsData.sheets)}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            >
              {sheetsData.sheetNames.map((name) => (
                <option key={name} value={name}>
                  {name} ({sheetsData.sheets[name].rows.length} rows)
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="xlsx-cal-name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Calendar Name
          </label>
          <input
            id="xlsx-cal-name"
            type="text"
            value={calName}
            onChange={(e) => setCalName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="xlsx-tz" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Output Timezone
          </label>
          <select
            id="xlsx-tz"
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
          <label htmlFor="xlsx-dur" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Default Duration (Min)
          </label>
          <input
            id="xlsx-dur"
            type="number"
            min={5}
            max={1440}
            value={defaultDuration}
            onChange={(e) => setDefaultDuration(Math.max(5, Number.parseInt(e.target.value || '60', 10) || 60))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>
      </div>

      {currentSheetObj && (
        <>
          <div className="mt-5 border-t border-zinc-800 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Column Mapping ({currentSheetObj.headers.length} columns detected)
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
                    <option value="">-- Skip / Not Mapped --</option>
                    {currentSheetObj.headers.map((h) => (
                      <option key={`${field.key}-${h}`} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          <DataPreviewTable
            headers={currentSheetObj.headers}
            rows={currentSheetObj.rows}
            title={`Sheet "${activeSheet}" Preview`}
            maxRows={10}
          />
        </>
      )}
    </BinaryConverterShell>
  );
}
