'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsUint8Array,
} from '@/components/converters/BinaryConverterShell';
import {
  binToXml,
  createSampleBin,
  crc32,
  parseHexAddressInput,
  parseKnownRanges,
} from '@/lib/binary-codecs';

export default function BinToXmlConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [binaryData, setBinaryData] = useState(null);
  const [mode, setMode] = useState('structured');
  const [wordSize, setWordSize] = useState('uint16');
  const [endianness, setEndianness] = useState('little');
  const [baseAddressInput, setBaseAddressInput] = useState('0x0000');
  const [silenceThreshold, setSilenceThreshold] = useState(16);
  const [knownRangesInput, setKnownRangesInput] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload a .bin file or load the sample to convert to XML.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const data = await readFileAsUint8Array(file);
      if (data.length === 0) throw new Error('The selected .bin file is empty.');
      setSelectedFile(file);
      setBinaryData(data);
      setStatusMessage(`Loaded ${file.name} (${data.length.toLocaleString()} bytes, CRC-32: ${crc32(data)}). Ready to convert.`);
    } catch (err) {
      setError(err.message || 'Failed to read BIN file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleBin();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_calibration.bin', size: sample.length });
    setBinaryData(sample);
    setStatusMessage(`Loaded sample_calibration.bin (${sample.length} bytes). Click "Convert to XML" to inspect output.`);
  }

  function handleClear() {
    setSelectedFile(null);
    setBinaryData(null);
    setResult(null);
    setError('');
    setStatusMessage('Upload a .bin file or load the sample to convert to XML.');
  }

  function handleConvert() {
    if (!binaryData) return;
    try {
      setError('');
      const baseAddress = parseHexAddressInput(baseAddressInput, 0);
      const knownRanges = parseKnownRanges(knownRangesInput);
      const res = binToXml(binaryData, {
        mode,
        wordSize,
        endianness,
        baseAddress,
        silenceThreshold,
        knownRanges,
      });
      setResult(res);
      setStatusMessage(`Converted ${binaryData.length.toLocaleString()} binary bytes into ${res.itemCount.toLocaleString()} XML entries.`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'BIN to XML conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'converted').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.xml`, 'application/xml;charset=utf-8');
  }

  const metrics = result
    ? [
        { label: 'Input BIN', value: `${result.byteLength.toLocaleString()} B` },
        { label: 'XML Output', value: `${result.text.length.toLocaleString()} chars` },
        { label: 'Elements / Regions', value: `${result.itemCount} / ${result.regionCount}` },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Binary to XML Utility"
      title="BIN to XML Converter"
      description="Convert raw .bin binary files into human-readable Structured Parameter XML, lossless Hex Blocks XML, or Base64-wrapped XML locally in your browser."
      accept=".bin"
      fileHint="Supports ECU calibrations, firmware dumps, and raw binary files (.bin)."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(binaryData)}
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="xml-mode" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            XML Output Structure
          </label>
          <select
            id="xml-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="structured">Structured Parameters (Regions + Params)</option>
            <option value="hexblocks">Hex Blocks (16-byte Lossless XML)</option>
            <option value="base64">Base64 BinaryDocument (Exact Round-Trip)</option>
          </select>
        </div>

        <div>
          <label htmlFor="word-size" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Word Size (Structured)
          </label>
          <select
            id="word-size"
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
          <label htmlFor="endianness" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Byte Order (Endianness)
          </label>
          <select
            id="endianness"
            value={endianness}
            onChange={(e) => setEndianness(e.target.value)}
            disabled={mode !== 'structured'}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          >
            <option value="little">Little-Endian (Intel / x86 / ARM)</option>
            <option value="big">Big-Endian (Motorola / PowerPC)</option>
          </select>
        </div>

        <div>
          <label htmlFor="base-addr" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Base Address (Hex)
          </label>
          <input
            id="base-addr"
            type="text"
            value={baseAddressInput}
            onChange={(e) => setBaseAddressInput(e.target.value)}
            placeholder="0x0000"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="silence-threshold" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Silence Threshold (00/FF Skip)
          </label>
          <input
            id="silence-threshold"
            type="number"
            min={1}
            max={4096}
            value={silenceThreshold}
            onChange={(e) => setSilenceThreshold(Math.max(1, Number.parseInt(e.target.value || '16', 10) || 16))}
            disabled={mode !== 'structured'}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          />
        </div>

        <div>
          <label htmlFor="known-ranges" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Known Map Ranges (Optional)
          </label>
          <input
            id="known-ranges"
            type="text"
            value={knownRangesInput}
            onChange={(e) => setKnownRangesInput(e.target.value)}
            disabled={mode !== 'structured'}
            placeholder="0x1000-0x10FF, 0x2000-0x20AF"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100 disabled:opacity-50"
          />
        </div>
      </div>
    </BinaryConverterShell>
  );
}
