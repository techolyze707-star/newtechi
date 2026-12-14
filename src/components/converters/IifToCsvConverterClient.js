'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, {
  downloadBlob,
  readFileAsText,
} from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import { parseIif, SAMPLE_IIF_TEXT } from '@/lib/accounting-codecs';
import { serializeCsv } from '@/lib/calendar-codecs';
import { exportRowsToExcel } from '@/lib/excel-helpers';

export default function IifToCsvConverterClient() {
  const [inputMode, setInputMode] = useState('file');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [parsed, setParsed] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const [delimiter, setDelimiter] = useState(',');
  const [includeBom, setIncludeBom] = useState(true);

  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a QuickBooks Desktop .iif file or paste IIF lines to convert into CSV or Excel.'
  );

  function loadParsed(text, fileObj) {
    const res = parseIif(text);
    setParsed(res);
    setActiveSection(res.sectionNames[0]);
    setError('');
    setStatusMessage(
      `Parsed ${res.totalRows.toLocaleString()} rows across ${res.sectionNames.length} IIF table${res.sectionNames.length > 1 ? 's' : ''}${fileObj ? ` from ${fileObj.name}` : ''}.`
    );
  }

  async function handleFileSelected(file) {
    try {
      setError('');
      const text = await readFileAsText(file);
      setSelectedFile(file);
      setRawText(text);
      loadParsed(text, file);
    } catch (err) {
      setParsed(null);
      setError(err.message || 'Unable to parse IIF file.');
    }
  }

  function handleLoadSample() {
    try {
      setInputMode('text');
      const obj = { name: 'quickbooks-sample.iif', size: SAMPLE_IIF_TEXT.length };
      setSelectedFile(obj);
      setRawText(SAMPLE_IIF_TEXT);
      loadParsed(SAMPLE_IIF_TEXT, obj);
    } catch (err) {
      setError(err.message || 'Failed to load sample IIF.');
    }
  }

  function handleClear() {
    setSelectedFile(null);
    setRawText('');
    setParsed(null);
    setActiveSection('');
    setError('');
    setStatusMessage(
      'Upload a QuickBooks Desktop .iif file or paste IIF lines to convert into CSV or Excel.'
    );
  }

  function handleConvert() {
    try {
      if (!rawText.trim()) throw new Error('Please upload an .iif file or paste content first.');
      loadParsed(rawText, selectedFile);
    } catch (err) {
      setParsed(null);
      setError(err.message || 'Failed to parse IIF.');
    }
  }

  const currentSectionData = useMemo(() => {
    if (!parsed || !activeSection) return null;
    const sec = parsed.sections[activeSection];
    if (!sec) return null;
    const csvText = serializeCsv(sec.headers, sec.rows, { delimiter, includeBom });
    return { ...sec, csvText };
  }, [parsed, activeSection, delimiter, includeBom]);

  function handleDownloadCsv() {
    if (!currentSectionData) return;
    const baseName = (selectedFile?.name || 'quickbooks-export').replace(/\.iif$/i, '');
    const ext = delimiter === '\t' ? 'tsv' : 'csv';
    downloadBlob(
      currentSectionData.csvText,
      `${baseName}-${activeSection.toLowerCase()}.${ext}`,
      'text/csv;charset=utf-8'
    );
  }

  async function handleDownloadExcel() {
    if (!currentSectionData) return;
    setIsBusy(true);
    try {
      const baseName = (selectedFile?.name || 'quickbooks-export').replace(/\.iif$/i, '');
      await exportRowsToExcel(currentSectionData.headers, currentSectionData.rows, {
        sheetName: activeSection,
        filename: `${baseName}-${activeSection.toLowerCase()}.xlsx`,
      });
    } catch (err) {
      setError(err.message || 'Excel export failed.');
    } finally {
      setIsBusy(false);
    }
  }

  const metrics = useMemo(() => {
    if (!parsed || !currentSectionData) return [];
    return [
      { label: 'Active Table', value: activeSection },
      { label: 'Table Rows', value: currentSectionData.rows.length.toLocaleString() },
      { label: 'Total IIF Tables', value: parsed.sectionNames.length.toLocaleString() },
      { label: 'Columns', value: currentSectionData.headers.length.toLocaleString() },
    ];
  }, [parsed, currentSectionData, activeSection]);

  return (
    <BinaryConverterShell
      badge="QuickBooks Desktop"
      title="IIF to CSV & Excel Converter"
      description="Convert QuickBooks Desktop Intuit Interchange Format (.iif) files—including TRNS, SPL, CUST, VEND, and ACCNT tables—into clean CSV or Excel (.xlsx) spreadsheets."
      accept=".iif,.txt"
      fileHint="Supports tab-delimited QuickBooks Desktop .iif exports of transactions, customers, vendors, and accounts."
      allowTextInput
      inputMode={inputMode}
      onInputModeChange={setInputMode}
      textValue={rawText}
      onTextChange={setRawText}
      textInputPlaceholder={'!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tMEMO\n!ENDTRNS'}
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(rawText.trim())}
      convertLabel="Parse .IIF Tables"
      isBusy={isBusy}
      canDownload={Boolean(currentSectionData)}
      onDownload={handleDownloadCsv}
      downloadLabel={delimiter === '\t' ? 'Download .TSV' : 'Download .CSV'}
      copyText={currentSectionData?.csvText || ''}
      metrics={metrics}
      previewText={currentSectionData?.csvText || ''}
      previewTitle={`Raw CSV Preview (${activeSection || 'Table'})`}
      warnings={parsed?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Your QuickBooks accounting records are processed locally in your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {parsed && parsed.sectionNames.length > 0 && (
          <div>
            <label htmlFor="iif-table-select" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              IIF Record Table
            </label>
            <select
              id="iif-table-select"
              value={activeSection}
              onChange={(e) => setActiveSection(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            >
              {parsed.sectionNames.map((name) => (
                <option key={name} value={name}>
                  !{name} ({parsed.sections[name].rows.length} rows)
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="iif-delim" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            CSV Delimiter
          </label>
          <select
            id="iif-delim"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={'\t'}>Tab (\t)</option>
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
            <input
              type="checkbox"
              checked={includeBom}
              onChange={(e) => setIncludeBom(e.target.checked)}
              className="h-4 w-4 accent-yellow-400"
            />
            <span>Include UTF-8 BOM</span>
          </label>
        </div>
      </div>

      {currentSectionData && (
        <>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleDownloadExcel}
              disabled={isBusy}
              className="rounded-lg border border-yellow-400/60 bg-yellow-400/10 px-4 py-2 text-xs font-bold text-yellow-300 transition hover:bg-yellow-400/20"
            >
              Export as Excel (.XLSX)
            </button>
          </div>
          <DataPreviewTable
            headers={currentSectionData.headers}
            rows={currentSectionData.rows}
            title={`IIF !${activeSection} Table Preview`}
          />
        </>
      )}
    </BinaryConverterShell>
  );
}
