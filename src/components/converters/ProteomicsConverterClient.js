'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import { serializeCsv } from '@/lib/calendar-codecs';
import {
  parseMgf,
  parseMzml,
  parseMzxml,
  SAMPLE_MGF_TEXT,
  SAMPLE_MZML_TEXT,
  SAMPLE_MZXML_TEXT,
  spectraToMgf,
  spectraToTabular,
} from '@/lib/proteomics-codecs';

const MODE_CONFIG = {
  'mzml-to-mgf': {
    badge: 'Proteomics / HUPO-PSI',
    title: 'mzML to MGF Converter',
    description:
      'Extract MS/MS spectra from HUPO-PSI .mzML files (32-bit/64-bit float, uncompressed or zlib) into Mascot Generic Format (.mgf) locally in your browser.',
    accept: '.mzml,.xml',
    fileHint: 'Supports MS1/MS2 .mzML spectra with Base64 32-bit or 64-bit arrays and zlib compression.',
    inputType: 'mzml',
    outputType: 'mgf',
    sampleName: 'sample-spectra.mzML',
    sampleText: SAMPLE_MZML_TEXT,
  },
  'mzml-to-csv': {
    badge: 'LC-MS Data Analysis',
    title: 'mzML to CSV Converter',
    description:
      'Decode .mzML mass spectrometry binary arrays into clean CSV peak lists or spectrum summary tables ready for R, Python pandas, and Excel.',
    accept: '.mzml,.xml',
    fileHint: 'Exports m/z + intensity peak lists or per-spectrum TIC / Base Peak summaries.',
    inputType: 'mzml',
    outputType: 'csv',
    sampleName: 'sample-spectra.mzML',
    sampleText: SAMPLE_MZML_TEXT,
  },
  'mgf-to-csv': {
    badge: 'Mascot Peak Export',
    title: 'MGF to CSV Converter',
    description:
      'Convert Mascot Generic Format (.mgf) MS/MS peak lists into structured CSV spreadsheets for proteomics analysis in Excel, R, or Python.',
    accept: '.mgf,.txt',
    fileHint: 'Parses BEGIN IONS / END IONS blocks, PEPMASS, CHARGE, RTINSECONDS, and peak pairs.',
    inputType: 'mgf',
    outputType: 'csv',
    sampleName: 'sample-spectra.mgf',
    sampleText: SAMPLE_MGF_TEXT,
  },
  'mzxml-to-mgf': {
    badge: 'Legacy Mass Spec XML',
    title: 'mzXML to MGF Converter',
    description:
      'Convert legacy Sashimi .mzXML files (big-endian interleaved 32/64-bit peaks, uncompressed or zlib) into Mascot Generic Format (.mgf) locally.',
    accept: '.mzxml,.xml',
    fileHint: 'Supports nested <scan> MS2 spectra, retentionTime ISO durations, and zlib <peaks>.',
    inputType: 'mzxml',
    outputType: 'mgf',
    sampleName: 'sample-spectra.mzXML',
    sampleText: SAMPLE_MZXML_TEXT,
  },
};

export default function ProteomicsConverterClient({ mode = 'mzml-to-mgf' }) {
  const cfg = MODE_CONFIG[mode] || MODE_CONFIG['mzml-to-mgf'];
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');

  const [msLevelFilter, setMsLevelFilter] = useState('all');
  const [minIntensity, setMinIntensity] = useState(0);
  const [topNPeaks, setTopNPeaks] = useState(0);
  const [csvMode, setCsvMode] = useState('peaks');
  const [delimiter, setDelimiter] = useState(',');

  const [spectra, setSpectra] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    `Upload a .${cfg.inputType} file or paste content to convert locally in your browser.`
  );

  async function parseByInputType(text) {
    if (cfg.inputType === 'mzml') return parseMzml(text);
    if (cfg.inputType === 'mzxml') return parseMzxml(text);
    return parseMgf(text);
  }

  async function runParse(text, fileObj) {
    setIsBusy(true);
    setError('');
    try {
      const parsedSpectra = await parseByInputType(text);
      setSpectra(parsedSpectra);
      setStatusMessage(
        `Decoded ${parsedSpectra.length.toLocaleString()} spectra${fileObj ? ` from ${fileObj.name}` : ''}.`
      );
    } catch (err) {
      setSpectra(null);
      setError(err.message || 'Failed to parse mass spectrometry file.');
    } finally {
      setIsBusy(false);
    }
  }

  async function handleFileSelected(file) {
    try {
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawText(text);
      await runParse(text, file);
    } catch (err) {
      setSpectra(null);
      setError(err.message || 'Unable to read file.');
    }
  }

  async function handleLoadSample() {
    setInputMode('text');
    const obj = { name: cfg.sampleName, size: cfg.sampleText.length };
    setSelectedFile(obj);
    setRawText(cfg.sampleText);
    await runParse(cfg.sampleText, obj);
  }

  function handleClear() {
    setSelectedFile(null);
    setRawText('');
    setSpectra(null);
    setError('');
    setStatusMessage(
      `Upload a .${cfg.inputType} file or paste content to convert locally in your browser.`
    );
  }

  async function handleConvert() {
    if (!rawText.trim()) {
      setError('Please upload a file or paste input data first.');
      return;
    }
    await runParse(rawText, selectedFile);
  }

  const outputData = useMemo(() => {
    if (!spectra) return null;
    try {
      if (cfg.outputType === 'mgf') {
        const res = spectraToMgf(spectra, {
          msLevelFilter,
          minIntensity,
          topNPeaks,
        });
        return { ...res, table: null, errorMsg: '' };
      }
      const tab = spectraToTabular(spectra, {
        mode: csvMode,
        msLevelFilter,
        minIntensity,
        topNPeaks,
      });
      const csvText = serializeCsv(tab.headers, tab.rows, { delimiter, includeBom: false });
      return {
        text: csvText,
        spectrumCount: tab.spectrumCount,
        totalPeaks: tab.totalPeaks,
        table: { headers: tab.headers, rows: tab.rows },
        errorMsg: '',
      };
    } catch (err) {
      return { text: '', spectrumCount: 0, totalPeaks: 0, table: null, errorMsg: err.message };
    }
  }, [spectra, cfg.outputType, msLevelFilter, minIntensity, topNPeaks, csvMode, delimiter]);

  function handleDownload() {
    if (!outputData?.text) return;
    const baseName = (selectedFile?.name || 'mass-spec-export').replace(/\.(mzml|mzxml|mgf|xml|txt)$/i, '');
    const ext = cfg.outputType === 'mgf' ? 'mgf' : delimiter === '\t' ? 'tsv' : 'csv';
    const mime = cfg.outputType === 'mgf' ? 'text/plain;charset=utf-8' : 'text/csv;charset=utf-8';
    downloadBlob(outputData.text, `${baseName}.${ext}`, mime);
  }

  const metrics = useMemo(() => {
    if (!spectra || !outputData || outputData.errorMsg) return [];
    const ms2Count = spectra.filter((s) => s.msLevel === 2).length;
    return [
      { label: 'Spectra Exported', value: outputData.spectrumCount.toLocaleString() },
      { label: 'Total Peaks', value: outputData.totalPeaks.toLocaleString() },
      { label: 'MS2 Spectra', value: ms2Count.toLocaleString() },
      { label: 'Output Size', value: `${outputData.text.length.toLocaleString()} B` },
    ];
  }, [spectra, outputData]);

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
      textInputPlaceholder={`Paste .${cfg.inputType} content here or click Load Sample...`}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawText.trim())}
      convertLabel={`Convert to ${cfg.outputType.toUpperCase()}`}
      isBusy={isBusy}
      canDownload={Boolean(outputData?.text)}
      onDownload={handleDownload}
      downloadLabel={`Download .${cfg.outputType === 'mgf' ? 'MGF' : delimiter === '\t' ? 'TSV' : 'CSV'}`}
      copyText={outputData?.text || ''}
      metrics={metrics}
      previewText={outputData?.text || ''}
      previewTitle={`Generated .${cfg.outputType.toUpperCase()} Preview`}
      error={error || outputData?.errorMsg || ''}
      statusMessage={statusMessage}
      trustText="100% Private & Secure: Clinical and proprietary LC-MS/MS spectra never leave your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="ms-level-filter" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            MS Level Filter
          </label>
          <select
            id="ms-level-filter"
            value={msLevelFilter}
            onChange={(e) => setMsLevelFilter(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="all">All MS Levels</option>
            <option value="ms2">MS2 Only (Recommended for MGF)</option>
            <option value="ms1">MS1 Only</option>
          </select>
        </div>

        <div>
          <label htmlFor="ms-min-int" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Min Peak Intensity
          </label>
          <input
            id="ms-min-int"
            type="number"
            min={0}
            value={minIntensity}
            onChange={(e) => setMinIntensity(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="ms-top-n" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Top-N Peaks / Scan (0 = All)
          </label>
          <input
            id="ms-top-n"
            type="number"
            min={0}
            value={topNPeaks}
            onChange={(e) => setTopNPeaks(Math.max(0, Number.parseInt(e.target.value || '0', 10) || 0))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        {cfg.outputType === 'csv' && (
          <div>
            <label htmlFor="ms-csv-mode" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              CSV Export Mode
            </label>
            <select
              id="ms-csv-mode"
              value={csvMode}
              onChange={(e) => setCsvMode(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            >
              <option value="peaks">Full Peak List (m/z + Intensity)</option>
              <option value="summary">Spectrum Summary (TIC + Base Peak)</option>
            </select>
          </div>
        )}
      </div>

      {cfg.outputType === 'csv' && (
        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="ms-csv-delim" className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Delimiter:
          </label>
          <select
            id="ms-csv-delim"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-zinc-100"
          >
            <option value=",">Comma (,)</option>
            <option value={'\t'}>Tab (\t)</option>
            <option value=";">Semicolon (;)</option>
          </select>
        </div>
      )}

      {outputData?.table && (
        <DataPreviewTable
          headers={outputData.table.headers}
          rows={outputData.table.rows}
          title={csvMode === 'summary' ? 'Spectrum Summary Table' : 'Peak List Table'}
        />
      )}
    </BinaryConverterShell>
  );
}
