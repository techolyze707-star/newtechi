'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import {
  createSampleXml,
  formatHexAddress,
  formatHexPreview,
  xmlToBin,
} from '@/lib/binary-codecs';

export default function XmlToBinConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [xmlText, setXmlText] = useState('');
  const [padByte, setPadByte] = useState(0x00);
  const [defaultEndianness, setDefaultEndianness] = useState('little');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload or paste XML containing Parameter, Table, Block, or Base64 BinaryData.');

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const text = await readFileAsText(file);
      if (!text.trim().startsWith('<')) {
        throw new Error('Selected file does not appear to be valid XML.');
      }
      setSelectedFile(file);
      setXmlText(text);
      setStatusMessage(`Loaded ${file.name} (${text.length.toLocaleString()} chars). Click "Convert to BIN".`);
    } catch (err) {
      setError(err.message || 'Failed to read XML file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleXml();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_calibration.xml', size: sample.length });
    setXmlText(sample);
    setInputMode('text');
    setStatusMessage('Loaded sample XML. Click "Convert to BIN" to compile into binary.');
  }

  function handleClear() {
    setSelectedFile(null);
    setXmlText('');
    setResult(null);
    setError('');
    setStatusMessage('Upload or paste XML containing Parameter, Table, Block, or Base64 BinaryData.');
  }

  function handleConvert() {
    if (!xmlText.trim()) return;
    try {
      setError('');
      const res = xmlToBin(xmlText, { padByte, defaultEndianness });
      setResult({
        ...res,
        hexPreview: formatHexPreview(res.bytes, 512, 0),
      });
      setStatusMessage(`Compiled ${res.byteLength.toLocaleString()} bytes (${res.detectedSchema}).`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'XML to BIN conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'compiled').replace(/\.[^.]+$/, '');
    downloadBlob(result.bytes, `${baseName}.bin`, 'application/octet-stream');
  }

  const metrics = result
    ? [
        { label: 'Binary Size', value: `${result.byteLength.toLocaleString()} B` },
        { label: 'Detected Schema', value: result.detectedSchema },
        { label: 'Address Range', value: `${formatHexAddress(result.minAddress)} - ${formatHexAddress(result.maxAddress)}` },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="XML to Binary Compiler"
      title="XML to BIN Converter"
      description="Compile structured Parameter/Table XML, HexBlock XML, or Base64 BinaryDocument XML back into a raw .bin binary image locally in your browser."
      accept=".xml,.xcal"
      fileHint="Supports Structured Parameter XML, Calibration XML, HexBlocks XML, and Base64 BinaryDocument XML."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={xmlText}
      onTextChange={(val) => {
        setXmlText(val);
        setResult(null);
      }}
      textInputPlaceholder={'<?xml version="1.0" encoding="UTF-8"?>\n<BinaryCalibration>...</BinaryCalibration>'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(xmlText.trim())}
      convertLabel="Convert to BIN"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .BIN"
      metrics={metrics}
      previewText={result?.hexPreview || ''}
      previewTitle="Compiled Binary Hex + ASCII Inspector (First 512 Bytes)"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pad-byte" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Gap / Padding Byte
          </label>
          <select
            id="pad-byte"
            value={padByte}
            onChange={(e) => setPadByte(Number.parseInt(e.target.value, 10))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value={0x00}>0x00 (Zero-filled gaps)</option>
            <option value={0xff}>0xFF (Erased Flash / EEPROM default)</option>
          </select>
        </div>

        <div>
          <label htmlFor="default-endian" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Fallback Endianness (if not in XML)
          </label>
          <select
            id="default-endian"
            value={defaultEndianness}
            onChange={(e) => setDefaultEndianness(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="little">Little-Endian</option>
            <option value="big">Big-Endian</option>
          </select>
        </div>
      </div>
    </BinaryConverterShell>
  );
}
