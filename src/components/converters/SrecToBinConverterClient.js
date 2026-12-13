'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import {
  createSampleSrec,
  formatHexAddress,
  formatHexPreview,
  srecToBin,
} from '@/lib/binary-codecs';

export default function SrecToBinConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [srecText, setSrecText] = useState('');
  const [padByte, setPadByte] = useState(0xff);
  const [trimLeading, setTrimLeading] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload or paste a Motorola S-Record (.srec, .s19, .s28, .s37, .mot) file.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const text = await readFileAsText(file);
      if (!/^S[0-9]/im.test(text)) {
        throw new Error('No Motorola S-Record lines (S0/S1/S2/S3) found in this file.');
      }
      setSelectedFile(file);
      setSrecText(text);
      setStatusMessage(`Loaded ${file.name} (${text.length.toLocaleString()} chars). Click "Convert to BIN".`);
    } catch (err) {
      setError(err.message || 'Failed to read S-Record file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleSrec();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_ecu.s19', size: sample.length });
    setSrecText(sample);
    setInputMode('text');
    setStatusMessage('Loaded sample S-Record file. Click "Convert to BIN".');
  }

  function handleClear() {
    setSelectedFile(null);
    setSrecText('');
    setResult(null);
    setError('');
    setStatusMessage('Upload or paste a Motorola S-Record (.srec, .s19, .s28, .s37, .mot) file.');
  }

  function handleConvert() {
    if (!srecText.trim()) return;
    try {
      setError('');
      const res = srecToBin(srecText, { padByte, trimLeading });
      const baseAddr = trimLeading ? res.minAddress : 0;
      setResult({
        ...res,
        hexPreview: formatHexPreview(res.bytes, 512, baseAddr),
      });
      setStatusMessage(
        `Decoded ${res.recordCount.toLocaleString()} S-Records${res.headerText ? ` (Header: "${res.headerText}")` : ''} into ${res.byteLength.toLocaleString()} binary bytes.`
      );
    } catch (err) {
      setResult(null);
      setError(err.message || 'SREC to BIN conversion failed.');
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
        { label: 'Address Range', value: `${formatHexAddress(result.minAddress)} - ${formatHexAddress(result.maxAddress)}` },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="Motorola S-Record Decoder"
      title="SREC to BIN Converter"
      description="Decode Motorola S-Record (.srec, .s19, .s28, .s37, .mot) files into raw .bin firmware images with checksum validation and S0 header inspection."
      accept=".srec,.s19,.s28,.s37,.mot,.sre"
      fileHint="Supports 16-bit (S1/S9), 24-bit (S2/S8), and 32-bit (S3/S7) Motorola S-Records."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={srecText}
      onTextChange={(val) => {
        setSrecText(val);
        setResult(null);
      }}
      textInputPlaceholder={'S00D000073616D706C652E73313904\nS1131000E5012EE51F00123456789ABCDEF01122EE\nS9031000EC'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(srecText.trim())}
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
          <label htmlFor="srec-pad-byte" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Gap Fill Byte
          </label>
          <select
            id="srec-pad-byte"
            value={padByte}
            onChange={(e) => setPadByte(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={0xff}>0xFF (Flash erased default)</option>
            <option value={0x00}>0x00 (Zero-filled)</option>
          </select>
        </div>

        <div>
          <label htmlFor="srec-trim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Address Alignment
          </label>
          <select
            id="srec-trim"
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
