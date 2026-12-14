'use client';

import { useMemo, useRef, useState } from 'react';
import { downloadBlob, readFileAsText } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  eventsToFlatRows,
  mergeIcsFiles,
  parseIcs,
  SAMPLE_ICS_SECOND_TEXT,
  SAMPLE_ICS_TEXT,
} from '@/lib/calendar-codecs';

const MAX_PREVIEW_CHARS = 12000;

export default function IcsMergerConverterClient() {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [loadedFiles, setLoadedFiles] = useState([]);
  const [calName, setCalName] = useState('Merged Calendar');
  const [deduplicateBy, setDeduplicateBy] = useState('uid');
  const [sortByStart, setSortByStart] = useState(true);
  const [preserveTimezones, setPreserveTimezones] = useState(true);
  const [dateFilterStart, setDateFilterStart] = useState('');
  const [dateFilterEnd, setDateFilterEnd] = useState('');

  const [mergeResult, setMergeResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Add two or more .ics calendar files to combine, deduplicate, and sort events locally.'
  );

  async function addFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    setError('');
    const nextAdditions = [];
    const errors = [];

    for (const file of incoming) {
      try {
        const content = await readFileAsText(file);
        const parsed = parseIcs(content);
        nextAdditions.push({
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          eventCount: parsed.events.length,
          content,
        });
      } catch (err) {
        errors.push(`${file.name}: ${err.message || 'Invalid ICS file'}`);
      }
    }

    if (nextAdditions.length) {
      setLoadedFiles((prev) => {
        const updated = [...prev, ...nextAdditions];
        setStatusMessage(
          `Loaded ${updated.length} calendar file${updated.length > 1 ? 's' : ''}. Click "Merge ICS Files" to combine.`
        );
        return updated;
      });
      setMergeResult(null);
    }

    if (errors.length) {
      setError(errors.join(' | '));
    }
  }

  function handleLoadSample() {
    setError('');
    const p1 = parseIcs(SAMPLE_ICS_TEXT);
    const p2 = parseIcs(SAMPLE_ICS_SECOND_TEXT);
    const sampleFiles = [
      {
        id: 'sample-1',
        name: 'team-sprint-schedule.ics',
        size: SAMPLE_ICS_TEXT.length,
        eventCount: p1.events.length,
        content: SAMPLE_ICS_TEXT,
      },
      {
        id: 'sample-2',
        name: 'client-meetings.ics',
        size: SAMPLE_ICS_SECOND_TEXT.length,
        eventCount: p2.events.length,
        content: SAMPLE_ICS_SECOND_TEXT,
      },
    ];
    setLoadedFiles(sampleFiles);
    const merged = mergeIcsFiles(sampleFiles, {
      calName,
      deduplicateBy,
      sortByStart,
      preserveTimezones,
      dateFilterStart,
      dateFilterEnd,
    });
    setMergeResult(merged);
    setStatusMessage(
      `Loaded 2 sample calendars (${merged.totalInputEvents} total events -> ${merged.mergedEventCount} merged, ${merged.duplicatesRemoved} duplicate removed).`
    );
  }

  function handleRemoveFile(id) {
    setLoadedFiles((prev) => prev.filter((f) => f.id !== id));
    setMergeResult(null);
  }

  function handleClear() {
    setLoadedFiles([]);
    setMergeResult(null);
    setDateFilterStart('');
    setDateFilterEnd('');
    setError('');
    setStatusMessage(
      'Add two or more .ics calendar files to combine, deduplicate, and sort events locally.'
    );
  }

  function handleMerge() {
    try {
      setError('');
      const merged = mergeIcsFiles(loadedFiles, {
        calName,
        deduplicateBy,
        sortByStart,
        preserveTimezones,
        dateFilterStart,
        dateFilterEnd,
      });
      setMergeResult(merged);
      setStatusMessage(
        `Merged ${loadedFiles.length} files: ${merged.mergedEventCount.toLocaleString()} events kept (${merged.duplicatesRemoved} duplicates removed).`
      );
    } catch (err) {
      setMergeResult(null);
      setError(err.message || 'Failed to merge ICS files.');
    }
  }

  function handleDownload() {
    if (!mergeResult) return;
    const slug = (calName || 'merged-calendar')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    downloadBlob(mergeResult.text, `${slug || 'merged-calendar'}.ics`, 'text/calendar;charset=utf-8');
  }

  async function handleCopy() {
    if (!mergeResult?.text) return;
    try {
      await navigator.clipboard.writeText(mergeResult.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  const previewTable = useMemo(() => {
    if (!mergeResult?.events?.length) return null;
    return eventsToFlatRows(mergeResult.events, {
      columns: ['Title', 'Start Date', 'Start Time', 'End Date', 'All Day', 'Location', 'UID'],
    });
  }, [mergeResult]);

  const truncatedPreview =
    mergeResult?.text && mergeResult.text.length > MAX_PREVIEW_CHARS
      ? `${mergeResult.text.slice(0, MAX_PREVIEW_CHARS)}\n\n... [Preview truncated at ${MAX_PREVIEW_CHARS.toLocaleString()} characters. Click Download .ICS to save the complete file.]`
      : mergeResult?.text || '';

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(234,179,8,0.15)] md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
              Calendar Utility
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              ICS Calendar Merger
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              Combine multiple .ics files into one clean, unified iCalendar feed locally in your
              browser. Automatically removes duplicate events, preserves VTIMEZONE blocks, and sorts
              chronologically.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-3.5 py-2 text-xs font-semibold text-yellow-300 transition hover:bg-yellow-500/20"
            >
              Load Sample (2 Files)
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

        {/* Multi-file Dropzone */}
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
            addFiles(e.dataTransfer?.files);
          }}
          className={`mt-6 rounded-xl border-2 border-dashed p-6 text-center transition md:p-9 ${
            dragActive ? 'border-yellow-400 bg-yellow-500/10' : 'border-zinc-600 bg-zinc-900/70'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".ics,.ical,.ifb"
            multiple
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
            aria-label="Upload multiple ICS calendar files"
          />
          <p className="text-base font-semibold text-zinc-100">
            Drop multiple .ics files here (or add more anytime)
          </p>
          <p className="mt-1.5 text-sm text-zinc-400">
            Select 2 or more Google Calendar, Outlook, or Apple Calendar .ics exports at once.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
          >
            Select .ICS Files
          </button>
        </div>

        {/* Loaded Files Queue */}
        {loadedFiles.length > 0 && (
          <div className="mt-5 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Queued Calendar Files ({loadedFiles.length})
            </p>
            <div className="space-y-2">
              {loadedFiles.map((file, idx) => (
                <div
                  key={file.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400/15 font-mono text-xs font-bold text-yellow-300">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-zinc-100">{file.name}</p>
                      <p className="text-xs text-zinc-400">
                        {file.eventCount.toLocaleString()} events &bull; {file.size.toLocaleString()} bytes
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(file.id)}
                    className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:border-red-500/60 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Merge Options */}
        <div className="mt-5 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="merge-cal-name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Merged Calendar Name
              </label>
              <input
                id="merge-cal-name"
                type="text"
                value={calName}
                onChange={(e) => setCalName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              />
            </div>

            <div>
              <label htmlFor="merge-dedup" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Deduplication Mode
              </label>
              <select
                id="merge-dedup"
                value={deduplicateBy}
                onChange={(e) => setDeduplicateBy(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              >
                <option value="uid">Remove Duplicate UIDs (Recommended)</option>
                <option value="summary-start">Remove Same Title + Start Time</option>
                <option value="none">Keep All Events (No Dedup)</option>
              </select>
            </div>

            <div>
              <label htmlFor="merge-date-start" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Filter From Date (Optional)
              </label>
              <input
                id="merge-date-start"
                type="date"
                value={dateFilterStart}
                onChange={(e) => setDateFilterStart(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              />
            </div>

            <div>
              <label htmlFor="merge-date-end" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Filter To Date (Optional)
              </label>
              <input
                id="merge-date-end"
                type="date"
                value={dateFilterEnd}
                onChange={(e) => setDateFilterEnd(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-200">
              <input
                type="checkbox"
                checked={sortByStart}
                onChange={(e) => setSortByStart(e.target.checked)}
                className="h-4 w-4 accent-yellow-400"
              />
              <span>Sort Events Chronologically</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-200">
              <input
                type="checkbox"
                checked={preserveTimezones}
                onChange={(e) => setPreserveTimezones(e.target.checked)}
                className="h-4 w-4 accent-yellow-400"
              />
              <span>Preserve &amp; Deduplicate VTIMEZONE Blocks</span>
            </label>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleMerge}
            disabled={loadedFiles.length === 0}
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Merge ICS Files
          </button>

          {mergeResult && (
            <>
              <button
                type="button"
                onClick={handleDownload}
                className="rounded-lg bg-yellow-400 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
              >
                Download Merged .ICS
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700"
              >
                {copied ? 'Copied!' : 'Copy Output'}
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
        {mergeResult && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Files Merged</p>
              <p className="mt-1 font-mono text-sm font-bold text-white">{loadedFiles.length}</p>
            </div>
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Final Events</p>
              <p className="mt-1 font-mono text-sm font-bold text-white">
                {mergeResult.mergedEventCount.toLocaleString()}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Duplicates Removed</p>
              <p className="mt-1 font-mono text-sm font-bold text-white">
                {mergeResult.duplicatesRemoved.toLocaleString()}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">VTIMEZONE Blocks</p>
              <p className="mt-1 font-mono text-sm font-bold text-white">
                {mergeResult.timezoneCount.toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {previewTable && (
          <DataPreviewTable
            headers={previewTable.headers}
            rows={previewTable.rows}
            title="Merged Schedule Preview"
          />
        )}

        {truncatedPreview && (
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Merged .ICS Preview
            </p>
            <pre className="max-h-80 overflow-auto rounded-xl border border-zinc-700 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
              {truncatedPreview}
            </pre>
          </div>
        )}

        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          100% Secure: Your calendar files are merged locally in your browser memory with zero uploads.
        </div>
      </div>
    </section>
  );
}
