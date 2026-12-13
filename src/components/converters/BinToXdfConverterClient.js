'use client';

import { useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsUint8Array,
} from '@/components/converters/BinaryConverterShell';
import {
  createSampleBin,
  crc32,
  detectBinRegionsForXdf,
  generateTunerProXdf,
} from '@/lib/binary-codecs';

export default function BinToXdfConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [binaryData, setBinaryData] = useState(null);
  const [xdfTitle, setXdfTitle] = useState('ECU Calibration Definition');
  const [silenceThreshold, setSilenceThreshold] = useState(16);
  const [minRegionBytes, setMinRegionBytes] = useState(8);
  const [maps, setMaps] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('Upload a .bin calibration image to scan for map regions and generate a TunerPro .xdf definition.');

  function scanRegions(data, threshold = silenceThreshold, minBytes = minRegionBytes) {
    const detected = detectBinRegionsForXdf(data, {
      silenceThreshold: threshold,
      minRegionBytes: minBytes,
      maxRegions: 50,
    });
    setMaps(detected);
    return detected;
  }

  async function handleFileSelected(file) {
    try {
      setError('');
      setResult(null);
      const data = await readFileAsUint8Array(file);
      if (data.length === 0) throw new Error('The selected .bin file is empty.');
      setSelectedFile(file);
      setBinaryData(data);
      const baseTitle = file.name.replace(/\.[^.]+$/, '');
      setXdfTitle(baseTitle);
      const detected = scanRegions(data);
      setStatusMessage(
        `Loaded ${file.name} (${data.length.toLocaleString()} B, CRC-32: ${crc32(data)}). Detected ${detected.length} candidate map regions.`
      );
    } catch (err) {
      setError(err.message || 'Failed to read BIN file.');
    }
  }

  function handleLoadSample() {
    const sample = createSampleBin();
    setError('');
    setResult(null);
    setSelectedFile({ name: 'sample_ecu_map.bin', size: sample.length });
    setBinaryData(sample);
    setXdfTitle('Sample ECU Calibration');
    const detected = scanRegions(sample);
    setStatusMessage(`Loaded sample_ecu_map.bin (${sample.length} B). Detected ${detected.length} map regions.`);
  }

  function handleClear() {
    setSelectedFile(null);
    setBinaryData(null);
    setMaps([]);
    setResult(null);
    setError('');
    setStatusMessage('Upload a .bin calibration image to scan for map regions and generate a TunerPro .xdf definition.');
  }

  function handleRescan() {
    if (!binaryData) return;
    try {
      setError('');
      setResult(null);
      const detected = scanRegions(binaryData, silenceThreshold, minRegionBytes);
      setStatusMessage(`Rescanned binary: ${detected.length} candidate map regions found.`);
    } catch (err) {
      setError(err.message || 'Region scan failed.');
    }
  }

  function updateMap(index, patch) {
    setMaps((prev) => prev.map((m, i) => (i === index ? { ...m, ...patch } : m)));
    setResult(null);
  }

  function addCustomMap() {
    setMaps((prev) => [
      ...prev,
      {
        id: `custom_${Date.now()}`,
        title: `Custom Map ${prev.length + 1}`,
        offsetHex: '0x0000',
        size: 16,
        rows: 4,
        cols: 4,
        elementBits: 16,
        endianness: 'little',
        uniqueBytes: '-',
        byteRange: 'custom',
        enabled: true,
      },
    ]);
    setResult(null);
  }

  function handleConvert() {
    if (!binaryData) return;
    try {
      setError('');
      const res = generateTunerProXdf(maps, {
        title: xdfTitle,
        binSize: binaryData.length,
      });
      setResult(res);
      setStatusMessage(`Generated TunerPro XDF v1.70 with ${res.mapCount} active table/constant definitions.`);
    } catch (err) {
      setResult(null);
      setError(err.message || 'XDF generation failed.');
    }
  }

  function handleDownload() {
    if (!result) return;
    const baseName = (selectedFile?.name || 'definition').replace(/\.[^.]+$/, '');
    downloadBlob(result.text, `${baseName}.xdf`, 'application/xml;charset=utf-8');
  }

  const enabledCount = maps.filter((m) => m.enabled).length;
  const metrics = binaryData
    ? [
        { label: 'BIN Size', value: `${binaryData.length.toLocaleString()} B` },
        { label: 'CRC-32', value: crc32(binaryData) },
        { label: 'Detected Regions', value: String(maps.length) },
        { label: 'Selected Maps', value: String(enabledCount) },
      ]
    : [];

  return (
    <BinaryConverterShell
      badge="TunerPro Definition Builder"
      title="BIN to XDF Generator"
      description="Scan any raw .bin ECU image for non-empty data blocks, customize rows, columns, bit-width, and endianness, and export a TunerPro-compatible .xdf skeleton locally."
      accept=".bin"
      fileHint="Detects contiguous calibration blocks inside .bin files and outputs XDFFORMAT v1.70 XML."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(binaryData && enabledCount > 0)}
      convertLabel="Generate .XDF"
      canDownload={Boolean(result)}
      onDownload={handleDownload}
      downloadLabel="Download .XDF"
      copyText={result?.text || ''}
      metrics={metrics}
      previewText={result?.text || ''}
      previewTitle="Generated TunerPro XDF XML Preview"
      error={error}
      statusMessage={statusMessage}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="xdf-title" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              XDF Definition Title
            </label>
            <input
              id="xdf-title"
              type="text"
              value={xdfTitle}
              onChange={(e) => setXdfTitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            />
          </div>

          <div>
            <label htmlFor="xdf-silence" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Silence Threshold
            </label>
            <input
              id="xdf-silence"
              type="number"
              min={4}
              max={4096}
              value={silenceThreshold}
              onChange={(e) => setSilenceThreshold(Math.max(4, Number.parseInt(e.target.value || '16', 10) || 16))}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            />
          </div>

          <div>
            <label htmlFor="xdf-min-bytes" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Min Region Bytes
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="xdf-min-bytes"
                type="number"
                min={2}
                max={4096}
                value={minRegionBytes}
                onChange={(e) => setMinRegionBytes(Math.max(2, Number.parseInt(e.target.value || '8', 10) || 8))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
              />
              <button
                type="button"
                onClick={handleRescan}
                disabled={!binaryData}
                className="shrink-0 rounded-lg border border-zinc-600 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700 disabled:opacity-50"
              >
                Rescan
              </button>
            </div>
          </div>
        </div>

        {binaryData && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Detected Map Regions ({maps.length})
              </p>
              <button
                type="button"
                onClick={addCustomMap}
                className="rounded-md border border-yellow-500/40 bg-yellow-500/10 px-2.5 py-1 text-xs font-semibold text-yellow-300 hover:bg-yellow-500/20"
              >
                + Add Custom Map
              </button>
            </div>

            {maps.length === 0 ? (
              <p className="rounded-lg border border-zinc-700 bg-zinc-950/60 p-4 text-xs text-zinc-400">
                No contiguous regions matched your current threshold. Try lowering Min Region Bytes or adding a custom map manually.
              </p>
            ) : (
              <div className="max-h-72 overflow-x-auto rounded-lg border border-zinc-700">
                <table className="w-full text-left text-xs text-zinc-200">
                  <thead className="bg-zinc-950 text-[11px] uppercase text-zinc-400">
                    <tr>
                      <th className="px-3 py-2">Use</th>
                      <th className="px-3 py-2">Map Title</th>
                      <th className="px-3 py-2">Offset</th>
                      <th className="px-3 py-2">Rows</th>
                      <th className="px-3 py-2">Cols</th>
                      <th className="px-3 py-2">Bits</th>
                      <th className="px-3 py-2">Endian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 bg-zinc-900/60">
                    {maps.map((m, idx) => (
                      <tr key={m.id}>
                        <td className="px-3 py-2">
                          <input
                            type="checkbox"
                            checked={m.enabled}
                            onChange={(e) => updateMap(idx, { enabled: e.target.checked })}
                            aria-label={`Include ${m.title}`}
                            className="h-4 w-4 accent-yellow-400"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={m.title}
                            onChange={(e) => updateMap(idx, { title: e.target.value })}
                            className="w-44 rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={m.offsetHex}
                            onChange={(e) => updateMap(idx, { offsetHex: e.target.value })}
                            className="w-24 rounded border border-zinc-700 bg-zinc-800 px-2 py-1 font-mono text-xs text-zinc-100"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="number"
                            min={1}
                            max={256}
                            value={m.rows}
                            onChange={(e) => updateMap(idx, { rows: Math.max(1, Number.parseInt(e.target.value || '1', 10) || 1) })}
                            className="w-16 rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="number"
                            min={1}
                            max={256}
                            value={m.cols}
                            onChange={(e) => updateMap(idx, { cols: Math.max(1, Number.parseInt(e.target.value || '1', 10) || 1) })}
                            className="w-16 rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={m.elementBits}
                            onChange={(e) => updateMap(idx, { elementBits: Number.parseInt(e.target.value, 10) })}
                            className="rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100"
                          >
                            <option value={8}>8-bit</option>
                            <option value={16}>16-bit</option>
                            <option value={32}>32-bit</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={m.endianness}
                            onChange={(e) => updateMap(idx, { endianness: e.target.value })}
                            className="rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100"
                          >
                            <option value="little">LE</option>
                            <option value="big">BE</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </BinaryConverterShell>
  );
}
