'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import {
  createSampleXml,
  parseHexAddressInput,
  xmlToXcal,
} from '@/lib/binary-codecs';

export default function XmlToXcalConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [xmlText, setXmlText] = useState('');
  const [outputFormat, setOutputFormat] = useState('hex');
  const [baseAddressInput, setBaseAddressInput] = useState('0x0000');
  const [silenceThreshold, setSilenceThreshold] = useState(16);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload or paste calibration XML to compile into an .xcal file.');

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
      setStatusMessage(`Loaded ${file.name} (${text.length.toLocaleString()} chars). Click "Convert to XCAL".`);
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
    setStatusMessage('Loaded sample calibration XML. Click "Convert to XCAL".');
  }

  function handleClear() {
    setSelectedFile(null);
    setXmlText('');
    setResult(null);
    setError('');
    setStatusMessage('Upload or paste calibration XML to compile into an .xcal file.');
  }

  function handleConvert() {
    if (!xmlText.trim()) return;
    try {
      setError('');
      const baseAddress = parseHexAddressInput(baseAddressInput, 0);
      const res = xmlToXcal(xmlText, {
        outputFormat,
        baseAddress,
        silenceThreshold,
      });
      setResult(res);
      setStatusMessage(`Generated ${res.outputFormat} (${res.recordCount.toLocaleString()} entries).`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'XML to XCAL conversion failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'calibration').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.xcal`, 'text/plain;charset=utf-8');
  }

  const metrics = result
    ? [
        { label: 'Target Format', value: result.outputFormat },
        { label: 'Payload Size', value: `${result.byteLength.toLocaleString()} B` },
        { label: 'Records / Params', value: result.recordCount.toLocaleString() },
        { label: 'CRC-32', value: result.crc32 },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="XML to XCAL Compiler"
      title="XML to XCAL Converter"
      description="Convert calibration XML (Parameter, Table, HexBlock, or Base64 XML) into Intel HEX .xcal or canonical Calibration XML .xcal locally in your browser."
      accept=".xml"
      fileHint="Supports Parameter/Table XML, HexBlock XML, and Base64 BinaryDocument XML."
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
      convertLabel="Convert to XCAL"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .XCAL"
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated XCAL Preview"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="xcal-out-fmt" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            XCAL Output Format
          </label>
          <select
            id="xcal-out-fmt"
            value={outputFormat}
            onChange={(e) => setOutputFormat(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="hex">Intel HEX (.xcal)</option>
            <option value="xml">Calibration XML (.xcal)</option>
          </select>
        </div>

        <div>
          <label htmlFor="xcal-base" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Base Address Offset (Hex)
          </label>
          <input
            id="xcal-base"
            type="text"
            value={baseAddressInput}
            onChange={(e) => setBaseAddressInput(e.target.value)}
            placeholder="0x0000"
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="xcal-sil" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Silence Threshold (00/FF)
          </label>
          <input
            id="xcal-sil"
            type="number"
            min={1}
            max={4096}
            value={silenceThreshold}
            onChange={(e) => setSilenceThreshold(Math.max(1, Number.parseInt(e.target.value || '16', 10) || 16))}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          />
        </div>
      </div>
    </BinaryConverterShell>
  );
}
