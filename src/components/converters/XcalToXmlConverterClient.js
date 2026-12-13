'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import { createSampleXcal, xcalToXml } from '@/lib/binary-codecs';

export default function XcalToXmlConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [xcalText, setXcalText] = useState('');
  const [mode, setMode] = useState('structured');
  const [wordSize, setWordSize] = useState('uint16');
  const [endianness, setEndianness] = useState('little');
  const [silenceThreshold, setSilenceThreshold] = useState(16);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload or paste an .xcal calibration file (Intel HEX or XML) to convert to clean XML.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const text = await readFileAsText(file);
      if (!text.trim().startsWith('<') && !/^:/m.test(text)) {
        throw new Error('File does not appear to be Intel HEX or XML XCAL format.');
      }
      setSelectedFile(file);
      setXcalText(text);
      setStatusMessage(`Loaded ${file.name} (${text.length.toLocaleString()} chars). Click "Convert to XML".`);
    } catch (err) {
      setError(err.message || 'Failed to read XCAL file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleXcal();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_cummins.xcal', size: sample.length });
    setXcalText(sample);
    setInputMode('text');
    setStatusMessage('Loaded sample .xcal calibration. Click "Convert to XML".');
  }

  function handleClear() {
    setSelectedFile(null);
    setXcalText('');
    setResult(null);
    setError('');
    setStatusMessage('Upload or paste an .xcal calibration file (Intel HEX or XML) to convert to clean XML.');
  }

  function handleConvert() {
    if (!xcalText.trim()) return;
    try {
      setError('');
      const res = xcalToXml(xcalText, {
        mode,
        wordSize,
        endianness,
        silenceThreshold,
        trimLeading: true,
      });
      setResult(res);
      setStatusMessage(`Converted ${res.sourceFormat} into ${res.itemCount.toLocaleString()} XML entries.`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'XCAL to XML conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'calibration').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.xml`, 'application/xml;charset=utf-8');
  }

  const metrics = result
    ? [
        { label: 'Source Format', value: result.sourceFormat },
        { label: 'Decoded Binary', value: `${result.byteLength.toLocaleString()} B` },
        { label: 'XML Elements', value: result.itemCount.toLocaleString() },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Cummins & ECU XCAL Utility"
      title="XCAL to XML Converter"
      description="Convert Intel HEX or legacy .xcal calibration files into clean, structured XML with grouped memory regions, typed parameters, and CRC-32 verification."
      accept=".xcal,.hex"
      fileHint="Auto-detects both Intel HEX .xcal and XML .xcal calibration files."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={xcalText}
      onTextChange={(val) => {
        setXcalText(val);
        setResult(null);
      }}
      textInputPlaceholder="Paste Intel HEX or XML .xcal content here..."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(xcalText.trim())}
      convertLabel="Convert to XML"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .XML"
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated XML Preview"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="xcal-xml-mode" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            XML Output Style
          </label>
          <select
            id="xcal-xml-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="structured">Structured Regions &amp; Parameters</option>
            <option value="hexblocks">Hex Blocks (16-byte Lossless)</option>
            <option value="base64">Base64 BinaryDocument</option>
          </select>
        </div>

        <div>
          <label htmlFor="xcal-word-size" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Word Size
          </label>
          <select
            id="xcal-word-size"
            value={wordSize}
            onChange={(e) => setWordSize(e.target.value)}
            disabled={mode !== 'structured'}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          >
            <option value="uint8">8-bit (uint8)</option>
            <option value="uint16">16-bit (uint16)</option>
            <option value="uint32">32-bit (uint32)</option>
          </select>
        </div>

        <div>
          <label htmlFor="xcal-endian" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Byte Order
          </label>
          <select
            id="xcal-endian"
            value={endianness}
            onChange={(e) => setEndianness(e.target.value)}
            disabled={mode !== 'structured'}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          >
            <option value="little">Little-Endian</option>
            <option value="big">Big-Endian</option>
          </select>
        </div>

        <div>
          <label htmlFor="xcal-silence" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Silence Threshold
          </label>
          <input
            id="xcal-silence"
            type="number"
            min={1}
            max={4096}
            value={silenceThreshold}
            onChange={(e) => setSilenceThreshold(Math.max(1, Number.parseInt(e.target.value || '16', 10) || 16))}
            disabled={mode !== 'structured'}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          />
        </div>
      </div>
    </BinaryConverterShell>
  );
}
