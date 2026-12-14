'use client';

import { useMemo, useState } from 'react';
import { downloadBlob } from '@/components/converters/BinaryConverterShell';
import {
  fontasyHimaliToUnicode,
  kantipurToUnicode,
  NEPALI_SAMPLES,
  preetiToUnicode,
  romanizedToUnicode,
  unicodeToKantipur,
} from '@/lib/nepali-codecs';

const MODE_CONFIG = {
  'preeti-to-unicode': {
    badge: 'Nepali Font Suite',
    title: 'Preeti to Unicode Converter',
    description:
      'Convert legacy Preeti font text into universal Nepali Devanagari Unicode with automatic short-i (ि) and reph (र्) reordering. Works offline in your browser.',
    inputLabel: 'Paste Preeti Font Text',
    outputLabel: 'Nepali Unicode Output',
    inputPlaceholder: 'gd:t], g]kfn ;\'Gb/ b]z xf]...',
    outputPlaceholder: 'नमस्ते, नेपाल सुन्दर देश हो...',
    downloadName: 'preeti-to-unicode.txt',
    convert: preetiToUnicode,
    tips: [
      ['l + s → कि', 'Automatic short-i reordering'],
      ['sd{ → कर्म', 'Automatic reph (र्) placement'],
      ['If / q / 1', 'क्ष / त्र / ज्ञ conjuncts'],
      ['cf / O{ / pm', 'आ / ई / ऊ vowels'],
    ],
  },
  'romanized-to-unicode': {
    badge: 'Phonetic Nepali Typing',
    title: 'Romanized to Nepali Unicode Converter',
    description:
      'Type Nepali phonetically using an English keyboard (e.g., namaste, nepal, dhanyabad) and get accurate Devanagari Unicode output instantly.',
    inputLabel: 'Type Romanized Nepali (English Letters)',
    outputLabel: 'Nepali Devanagari Unicode Output',
    inputPlaceholder: 'namaste nepal | hami nepali houm...',
    outputPlaceholder: 'नमस्ते नेपाल । हामी नेपाली हौँ...',
    downloadName: 'romanized-to-unicode.txt',
    convert: romanizedToUnicode,
    tips: [
      ['namaste → नमस्ते', 'Auto conjunct halant'],
      ['aa / ii / uu', 'आ / ई / ऊ long vowels'],
      ['T / D / N', 'ट / ड / ण retroflex'],
      ['* / ** / |', 'ं / ँ / । danda'],
    ],
  },
  'kantipur-to-unicode': {
    badge: 'Legacy Nepali Font',
    title: 'Kantipur to Unicode Converter',
    description:
      'Convert Kantipur font text from legacy newspaper layouts, government forms, and Word documents into clean Nepali Unicode.',
    inputLabel: 'Paste Kantipur Font Text',
    outputLabel: 'Nepali Unicode Output',
    inputPlaceholder: 'gd:t], g]kfn...',
    outputPlaceholder: 'नमस्ते, नेपाल...',
    downloadName: 'kantipur-to-unicode.txt',
    convert: kantipurToUnicode,
    tips: [
      ['ç / Í / Î', 'क्र / त्र / ज्ञ Kantipur glyphs'],
      ['l + cons → कि', 'Automatic short-i reordering'],
      ['sd{ → कर्म', 'Automatic reph placement'],
      ['0–9 → ण–९', 'Legacy digit mapping'],
    ],
  },
  'unicode-to-kantipur': {
    badge: 'Legacy Nepali Font',
    title: 'Unicode to Kantipur Converter',
    description:
      'Convert standard Nepali Devanagari Unicode text into legacy Kantipur font encoding for PageMaker, InDesign, and older publishing workflows.',
    inputLabel: 'Paste Nepali Unicode Text',
    outputLabel: 'Kantipur Font Output',
    inputPlaceholder: 'नेपाली यूनिकोड यहाँ पेस्ट गर्नुहोस्...',
    outputPlaceholder: 'Kantipur font encoding output...',
    downloadName: 'unicode-to-kantipur.txt',
    convert: unicodeToKantipur,
    tips: [
      ['नमस्ते → gd:t]', 'Instant real-time mapping'],
      ['कि → ls', 'Visual short-i placement'],
      ['कर्म → sd{', 'Visual reph placement'],
      ['०–९ → !)–(', 'Nepali digits to Kantipur'],
    ],
  },
  'fontasy-himali-to-unicode': {
    badge: 'Legacy Nepali Font',
    title: 'Fontasy Himali to Unicode Converter',
    description:
      'Decode Fontasy Himali TT legacy Nepali text into modern UTF-8 Devanagari Unicode ready for websites, email, and Google Docs.',
    inputLabel: 'Paste Fontasy Himali Font Text',
    outputLabel: 'Nepali Unicode Output',
    inputPlaceholder: 'gd:t], g]kfn...',
    outputPlaceholder: 'नमस्ते, नेपाल...',
    downloadName: 'fontasy-himali-to-unicode.txt',
    convert: fontasyHimaliToUnicode,
    tips: [
      ['Ì / Í / Î', 'क्र / त्र / क्ष special glyphs'],
      ['l + cons → कि', 'Short-i cluster reordering'],
      ['sd{ → कर्म', 'Reph placement'],
      ['100% Local', 'Zero text leaves your browser'],
    ],
  },
};

export default function NepaliTextConverterClient({ mode = 'preeti-to-unicode' }) {
  const cfg = MODE_CONFIG[mode] || MODE_CONFIG['preeti-to-unicode'];
  const [inputText, setInputText] = useState('');
  const [fontSize, setFontSize] = useState('text-base');
  const [copied, setCopied] = useState(false);

  const outputText = useMemo(() => cfg.convert(inputText), [cfg, inputText]);

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const charCount = inputText.length;

  async function handleCopy() {
    if (!outputText.trim()) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failure
    }
  }

  function handleLoadSample() {
    setInputText(NEPALI_SAMPLES[mode] || '');
    setCopied(false);
  }

  function handleClear() {
    setInputText('');
    setCopied(false);
  }

  function handleDownload() {
    if (!outputText.trim()) return;
    downloadBlob(outputText, cfg.downloadName, 'text/plain;charset=utf-8');
  }

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(234,179,8,0.15)] md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
              {cfg.badge}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {cfg.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              {cfg.description}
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

        {/* Toolbar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex gap-4">
            <span>
              Characters: <strong className="text-zinc-100">{charCount.toLocaleString()}</strong>
            </span>
            <span>
              Words: <strong className="text-zinc-100">{wordCount.toLocaleString()}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span>Text Size:</span>
            {[
              ['text-sm', 'S'],
              ['text-base', 'M'],
              ['text-lg', 'L'],
            ].map(([cls, lbl]) => (
              <button
                key={cls}
                type="button"
                onClick={() => setFontSize(cls)}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  fontSize === cls
                    ? 'bg-yellow-400 text-zinc-950'
                    : 'border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Dual Pane */}
        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/70 p-4">
            <label htmlFor="nepali-input" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
              {cfg.inputLabel}
            </label>
            <textarea
              id="nepali-input"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setCopied(false);
              }}
              placeholder={cfg.inputPlaceholder}
              spellCheck={false}
              className={`h-72 w-full resize-y rounded-lg border border-zinc-700 bg-zinc-950 p-3.5 leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none ${fontSize}`}
            />
          </div>

          <div className="rounded-xl border border-zinc-700 bg-zinc-900/70 p-4">
            <label htmlFor="nepali-output" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
              {cfg.outputLabel}
            </label>
            <textarea
              id="nepali-output"
              readOnly
              value={outputText}
              placeholder={cfg.outputPlaceholder}
              className={`h-72 w-full resize-y rounded-lg border border-zinc-700 bg-zinc-950 p-3.5 leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:outline-none ${fontSize}`}
            />

            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!outputText.trim()}
                className="rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? 'Copied!' : 'Copy Output'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                disabled={!outputText.trim()}
                className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Download .TXT
              </button>
            </div>
          </div>
        </div>

        {/* Quick Reference Chips */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.tips.map(([rule, desc]) => (
            <div
              key={rule}
              className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2.5"
            >
              <p className="font-mono text-xs font-bold text-yellow-300">{rule}</p>
              <p className="mt-1 text-xs text-zinc-400">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          100% Private &amp; Real-Time: All Nepali font conversion happens locally in your browser.
        </div>
      </div>
    </section>
  );
}
