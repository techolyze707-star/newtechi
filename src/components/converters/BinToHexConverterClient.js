'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsUint8Array,
} from '@/components/converters/BinaryConverterShell';
import {
  binToIntelHex,
  createSampleBin,
  crc32,
  formatHexAddress,
  parseHexAddressInput,
} from '@/lib/binary-codecs';

export default function BinToHexConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [binaryData, setBinaryData] = useState(null);
  const [baseAddressInput, setBaseAddressInput] = useState('0x00000000');
  const [bytesPerLine, setBytesPerLine] = useState(16);
  const [sparse, setSparse] = useState(false);
  const [silenceThreshold, setSilenceThreshold] = useState(16);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload a .bin firmware or EEPROM image to encode into Intel HEX.');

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
    setSelectedFile({ name: 'firmware_sample.bin', size: sample.length });
    setBinaryData(sample);
    setStatusMessage(`Loaded firmware_sample.bin (${sample.length} bytes). Click "Convert to Intel HEX".`);
  }

  function handleClear() {
    setSelectedFile(null);
    setBinaryData(null);
    setResult(null);
    setError('');
    setStatusMessage('Upload a .bin firmware or EEPROM image to encode into Intel HEX.');
  }

  function handleConvert() {
    if (!binaryData) return;
    try {
      setError('');
      const baseAddress = parseHexAddressInput(baseAddressInput, 0);
      const res = binToIntelHex(binaryData, {
        baseAddress,
        bytesPerLine,
        sparse,
        silenceThreshold,
      });
      setResult(res);
      setStatusMessage(`Encoded ${res.byteCount.toLocaleString()} bytes across ${res.recordCount.toLocaleString()} Intel HEX records.`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'BIN to Intel HEX conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'firmware').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.hex`, 'text/plain;charset=utf-8');
  }

  const metrics = result
    ? [
        { label: 'Encoded Bytes', value: `${result.byteCount.toLocaleString()} B` },
        { label: 'HEX Records', value: result.recordCount.toLocaleString() },
        { label: 'Address Span', value: `${formatHexAddress(result.startAddress, 8)} - ${formatHexAddress(result.endAddress, 8)}` },
        { label: 'Input CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Firmware & Microcontroller Utility"
      title="BIN to Intel HEX Converter"
      description="Encode raw .bin firmware images into standard 32-bit Intel HEX (.hex) records with Extended Linear Address (04) support and exact record checksums."
      accept=".bin"
      fileHint="Supports STM32, AVR, PIC, ESP32, ARM Cortex-M, and EEPROM .bin files."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(binaryData)}
      convertLabel="Convert to Intel HEX"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .HEX"
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated Intel HEX Preview"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="hex-base-addr" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Base Flash Address (Hex)
          </label>
          <input
            id="hex-base-addr"
            type="text"
            value={baseAddressInput}
            onChange={(e) => setBaseAddressInput(e.target.value)}
            placeholder="0x08000000"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="bytes-per-line" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Bytes Per Line
          </label>
          <select
            id="bytes-per-line"
            value={bytesPerLine}
            onChange={(e) => setBytesPerLine(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={16}>16 bytes (Standard I32HEX)</option>
            <option value={32}>32 bytes (Compact HEX)</option>
          </select>
        </div>

        <div>
          <label htmlFor="sparse-mode" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Blank Regions (0x00/0xFF)
          </label>
          <select
            id="sparse-mode"
            value={sparse ? 'skip' : 'full'}
            onChange={(e) => setSparse(e.target.value === 'skip')}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="full">Include All Bytes (Full Image)</option>
            <option value="skip">Skip Long Empty Blocks (Sparse)</option>
          </select>
        </div>

        <div>
          <label htmlFor="hex-silence" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Skip Threshold (Bytes)
          </label>
          <input
            id="hex-silence"
            type="number"
            min={1}
            max={4096}
            value={silenceThreshold}
            onChange={(e) => setSilenceThreshold(Math.max(1, Number.parseInt(e.target.value || '16', 10) || 16))}
            disabled={!sparse}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 disabled:opacity-50"
          />
        </div>
      </div>
    </BinaryConverterShell>
  );
}
