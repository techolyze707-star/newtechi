'use client';

import { useRef, useState } from 'react';

const MAX_PREVIEW_CHARS = 12000;

export function downloadBlob(data, filename, mimeType = 'application/octet-stream') {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function readFileAsUint8Array(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result));
    reader.onerror = () => reject(new Error(`Unable to read ${file.name}.`));
    reader.readAsArrayBuffer(file);
  });
}

export function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Unable to read ${file.name}.`));
    reader.readAsText(file);
  });
}

export default function BinaryConverterShell({
  badge,
  title,
  description,
  accept,
  fileHint,
  allowTextInput = false,
  textInputPlaceholder = 'Paste text content here...',
  inputMode = 'file',
  onInputModeChange,
  textValue = '',
  onTextChange,
  selectedFile = null,
  onFileSelected,
  onLoadSample,
  onClear,
  onConvert,
  canConvert = false,
  convertLabel = 'Convert Now',
  isBusy = false,
  canDownload = false,
  onDownload,
  downloadLabel = 'Download Output',
  copyText = '',
  metrics = [],
  previewText = '',
  previewTitle = 'Output Preview',
  warnings = [],
  error = '',
  statusMessage = '',
  trustText = '100% Secure: Your files never leave your browser. All parsing and binary encoding run locally in JavaScript.',
  children,
}) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [copied, setCopied] = useState(false);

  function triggerFilePicker() {
    fileInputRef.current?.click();
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setDragActive(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file && onFileSelected) {
      onFileSelected(file);
    }
  }

  function handleFileChange(e) {
    const file = e.target?.files?.[0];
    if (file && onFileSelected) {
      onFileSelected(file);
    }
    e.target.value = '';
  }

  async function handleCopy() {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const truncatedPreview =
    previewText && previewText.length > MAX_PREVIEW_CHARS
      ? `${previewText.slice(0, MAX_PREVIEW_CHARS)}\n\n... [Preview truncated at ${MAX_PREVIEW_CHARS.toLocaleString()} characters. Click Download to save the complete ${previewText.length.toLocaleString()}-character output.]`
      : previewText;

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(234,179,8,0.15)] md:p-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
              {badge}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {onLoadSample && (
              <button
                type="button"
                onClick={onLoadSample}
                disabled={isBusy}
                className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-3.5 py-2 text-xs font-semibold text-yellow-300 transition hover:bg-yellow-500/20 disabled:opacity-50"
              >
                Load Sample
              </button>
            )}
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                disabled={isBusy}
                className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-700 disabled:opacity-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Input Mode Tabs */}
        {allowTextInput && onInputModeChange && (
          <div className="mt-6 inline-flex rounded-lg border border-zinc-700 bg-zinc-900 p-1">
            <button
              type="button"
              onClick={() => onInputModeChange('file')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                inputMode === 'file'
                  ? 'bg-yellow-400 text-zinc-950'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Upload File
            </button>
            <button
              type="button"
              onClick={() => onInputModeChange('text')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                inputMode === 'text'
                  ? 'bg-yellow-400 text-zinc-950'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Paste Text
            </button>
          </div>
        )}

        {/* File Dropzone or Textarea */}
        {(!allowTextInput || inputMode === 'file') ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`mt-5 rounded-xl border-2 border-dashed p-6 text-center transition md:p-9 ${
              dragActive
                ? 'border-yellow-400 bg-yellow-500/10'
                : 'border-zinc-600 bg-zinc-900/70'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
              aria-label={`Upload ${accept} file`}
            />
            <p className="text-base font-semibold text-zinc-100">
              {selectedFile ? `Loaded: ${selectedFile.name}` : `Drop your ${accept} file here`}
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">{fileHint}</p>
            <button
              type="button"
              onClick={triggerFilePicker}
              className="mt-5 rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
            >
              Select File
            </button>
            {selectedFile && (
              <p className="mt-3 text-xs font-medium text-emerald-300">
                {selectedFile.name} ({selectedFile.size.toLocaleString()} bytes)
              </p>
            )}
          </div>
        ) : (
          <div className="mt-5">
            <label htmlFor="paste-input" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Paste Input Content
            </label>
            <textarea
              id="paste-input"
              rows={8}
              value={textValue}
              onChange={(e) => onTextChange?.(e.target.value)}
              placeholder={textInputPlaceholder}
              spellCheck={false}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950/90 p-4 font-mono text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
            />
          </div>
        )}

        {/* Format-Specific Options */}
        {children && (
          <div className="mt-5 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-4">
            {children}
          </div>
        )}

        {/* Primary Action Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onConvert}
            disabled={!canConvert || isBusy}
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isBusy ? 'Processing...' : convertLabel}
          </button>

          {canDownload && (
            <button
              type="button"
              onClick={onDownload}
              className="rounded-lg bg-yellow-400 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
            >
              {downloadLabel}
            </button>
          )}

          {copyText && canDownload && (
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700"
            >
              {copied ? 'Copied!' : 'Copy Output'}
            </button>
          )}
        </div>

        {/* Status / Error */}
        {(error || statusMessage) && (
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
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200">
            <p className="font-bold">Checksum / Parser Warnings ({warnings.length}):</p>
            <ul className="mt-1.5 list-inside list-disc space-y-1">
              {warnings.slice(0, 5).map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
              {warnings.length > 5 && <li>...and {warnings.length - 5} more warnings.</li>}
            </ul>
          </div>
        )}

        {/* Metrics Bar */}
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

        {/* Output Preview */}
        {truncatedPreview && (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {previewTitle}
              </p>
            </div>
            <pre className="max-h-80 overflow-auto rounded-xl border border-zinc-700 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
              {truncatedPreview}
            </pre>
          </div>
        )}

        {/* Privacy Banner */}
        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          {trustText}
        </div>
      </div>
    </section>
  );
}
