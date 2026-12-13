'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import {
  createSampleIntelHex,
  formatHexAddress,
  formatHexPreview,
  intelHexToBin,
} from '@/lib/binary-codecs';

export default function HexToBinConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [hexText, setHexText] = useState('');
  const [padByte, setPadByte] = useState(0xff);
  const [trimLeading, setTrimLeading] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload or paste an Intel HEX (.hex / .ihex) file to decode into raw .bin.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const text = await readFileAsText(file);
      if (!/^:/m.test(text)) {
        throw new Error('No Intel HEX records starting with ":" were found.');
      }
      setSelectedFile(file);
      setHexText(text);
      setStatusMessage(`Loaded ${file.name} (${text.length.toLocaleString()} chars). Click "Convert to BIN".`);
    } catch (err) {
      setError(err.message || 'Failed to read Intel HEX file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleIntelHex();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_firmware.hex', size: sample.length });
    setHexText(sample);
    setInputMode('text');
    setStatusMessage('Loaded sample Intel HEX records. Click "Convert to BIN".');
  }

  function handleClear() {
    setSelectedFile(null);
    setHexText('');
    setResult(null);
    setError('');
    setStatusMessage('Upload or paste an Intel HEX (.hex / .ihex) file to decode into raw .bin.');
  }

  function handleConvert() {
    if (!hexText.trim()) return;
    try {
      setError('');
      const res = intelHexToBin(hexText, { padByte, trimLeading });
      const baseAddr = trimLeading ? res.minAddress : 0;
      setResult({
        ...res,
        hexPreview: formatHexPreview(res.bytes, 512, baseAddr),
      });
      setStatusMessage(
        `Decoded ${res.recordCount.toLocaleString()} data records into ${res.byteLength.toLocaleString()} binary bytes.`
      );
    } catch (err) {
      setResult(null);
      setError(err.message || 'Intel HEX to BIN conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'firmware').replace(/\.[^.]+$/, '');
    downloadBlob(result.bytes, `${baseName}.bin`, 'application/octet-stream');
  }

  const metrics = result
    ? [
        { label: 'Output BIN Size', value: `${result.byteLength.toLocaleString()} B` },
        { label: 'Data Records', value: result.recordCount.toLocaleString() },
        { label: 'Address Range', value: `${formatHexAddress(result.minAddress, 8)} - ${formatHexAddress(result.maxAddress, 8)}` },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Intel HEX Decoder"
      title="Intel HEX to BIN Converter"
      description="Decode Intel HEX (.hex, .ihex, .mcs) records into raw .bin images with full Extended Linear (04) and Segment (02) addressing and line checksum checks."
      accept=".hex,.ihex,.mcs,.xcal"
      fileHint="Supports I8HEX, I16HEX, and I32HEX files up to 64 MB span."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={hexText}
      onTextChange={(val) => {
        setHexText(val);
        setResult(null);
      }}
      textInputPlaceholder={':020000040000FA\n:10000000E5012EE51F00123456789ABCDEF0112201\n:00000001FF'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(hexText.trim())}
      convertLabel="Convert to BIN"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .BIN"
      warnings={result?.checksumWarnings || []}
      metrics={metrics}
      previewText={result?.hexPreview || ''}
      previewTitle="Decoded Binary Hex + ASCII Inspector (First 512 Bytes)"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hex-pad-byte" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Unmapped Gap Fill Byte
          </label>
          <select
            id="hex-pad-byte"
            value={padByte}
            onChange={(e) => setPadByte(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={0xff}>0xFF (Flash memory default)</option>
            <option value={0x00}>0x00 (Zero-filled)</option>
          </select>
        </div>

        <div>
          <label htmlFor="hex-trim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Address Alignment
          </label>
          <select
            id="hex-trim"
            value={trimLeading ? 'trim' : 'absolute'}
            onChange={(e) => setTrimLeading(e.target.value === 'trim')}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="trim">Trim Leading Empty Space (Start at Min Address)</option>
            <option value="absolute">Absolute Offset (Pad from 0x00000000)</option>
          </select>
        </div>
      </div>
    </BinaryConverterShell>
  );
}
