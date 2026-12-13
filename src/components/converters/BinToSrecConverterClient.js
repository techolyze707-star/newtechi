'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsUint8Array,
} from '@/components/converters/BinaryConverterShell';
import {
  binToSrec,
  createSampleBin,
  crc32,
  formatHexAddress,
  parseHexAddressInput,
} from '@/lib/binary-codecs';

export default function BinToSrecConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [binaryData, setBinaryData] = useState(null);
  const [baseAddressInput, setBaseAddressInput] = useState('0x0000');
  const [recordFormat, setRecordFormat] = useState('auto');
  const [bytesPerLine, setBytesPerLine] = useState(16);
  const [headerText, setHeaderText] = useState('techolyze.com');
  const [fileExt, setFileExt] = useState('srec');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload a .bin file to generate Motorola S-Record (S0/S1/S2/S3) output.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const data = await readFileAsUint8Array(file);
      if (data.length === 0) throw new Error('The selected .bin file is empty.');
      setSelectedFile(file);
      setBinaryData(data);
      setStatusMessage(`Loaded ${file.name} (${data.length.toLocaleString()} bytes, CRC-32: ${crc32(data)}).`);
    } catch (err) {
      setError(err.message || 'Failed to read BIN file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleBin();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'ecu_image.bin', size: sample.length });
    setBinaryData(sample);
    setStatusMessage(`Loaded ecu_image.bin (${sample.length} bytes). Click "Convert to SREC".`);
  }

  function handleClear() {
    setSelectedFile(null);
    setBinaryData(null);
    setResult(null);
    setError('');
    setStatusMessage('Upload a .bin file to generate Motorola S-Record (S0/S1/S2/S3) output.');
  }

  function handleConvert() {
    if (!binaryData) return;
    try {
      setError('');
      const baseAddress = parseHexAddressInput(baseAddressInput, 0);
      const res = binToSrec(binaryData, {
        baseAddress,
        recordFormat,
        bytesPerLine,
        headerText,
      });
      setResult(res);
      setStatusMessage(`Generated ${res.recordCount.toLocaleString()} Motorola ${res.addressType} records.`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'BIN to SREC conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'firmware').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.${fileExt}`, 'text/plain;charset=utf-8');
  }

  const metrics = result
    ? [
        { label: 'Input BIN', value: `${result.byteCount.toLocaleString()} B` },
        { label: 'Record Type', value: result.addressType },
        { label: 'Total Lines', value: result.recordCount.toLocaleString() },
        { label: 'Address Span', value: `${formatHexAddress(result.startAddress)} - ${formatHexAddress(result.endAddress)}` },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Motorola S-Record Encoder"
      title="BIN to SREC Converter"
      description="Convert binary (.bin) firmware or automotive ECU dumps into Motorola S-Record (.srec, .s19, .s28, .s37) files with S0 headers and exact one's-complement checksums."
      accept=".bin"
      fileHint="Supports NXP/Freescale, Motorola, Tricore, MPC5xxx, and embedded .bin images."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(binaryData)}
      convertLabel="Convert to SREC"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel={`Download .${fileExt.toUpperCase()}`}
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated Motorola S-Record Preview"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="srec-base" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Base Address (Hex)
          </label>
          <input
            id="srec-base"
            type="text"
            value={baseAddressInput}
            onChange={(e) => setBaseAddressInput(e.target.value)}
            placeholder="0x0000"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="srec-format" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Address Width
          </label>
          <select
            id="srec-format"
            value={recordFormat}
            onChange={(e) => setRecordFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="auto">Auto (S1 / S2 / S3)</option>
            <option value="s1">S1 / S9 (16-bit)</option>
            <option value="s2">S2 / S8 (24-bit)</option>
            <option value="s3">S3 / S7 (32-bit)</option>
          </select>
        </div>

        <div>
          <label htmlFor="srec-bpl" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Bytes Per Line
          </label>
          <select
            id="srec-bpl"
            value={bytesPerLine}
            onChange={(e) => setBytesPerLine(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={16}>16 bytes</option>
            <option value={32}>32 bytes</option>
          </select>
        </div>

        <div>
          <label htmlFor="srec-header" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            S0 Header Text
          </label>
          <input
            id="srec-header"
            type="text"
            maxLength={32}
            value={headerText}
            onChange={(e) => setHeaderText(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="srec-ext" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Download Extension
          </label>
          <select
            id="srec-ext"
            value={fileExt}
            onChange={(e) => setFileExt(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="srec">.srec</option>
            <option value="s19">.s19</option>
            <option value="s28">.s28</option>
            <option value="s37">.s37</option>
            <option value="mot">.mot</option>
          </select>
        </div>
      </div>
    </BinaryConverterShell>
  );
}
