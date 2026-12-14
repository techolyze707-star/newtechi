'use client';

import { useMemo, useState } from 'react';
import BinaryConverterShell, { downloadBlob } from '@/components/converters/BinaryConverterShell';
import DataPreviewTable from '@/components/converters/DataPreviewTable';
import {
  autoMapContactHeaders,
  parseCsv,
  rowsToVcf,
  SAMPLE_CONTACTS_CSV,
} from '@/lib/calendar-codecs';
import { readSpreadsheetFile } from '@/lib/excel-helpers';

const CONTACT_MAPPING_FIELDS = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Primary Email' },
  { key: 'email2', label: 'Secondary Email' },
  { key: 'mobilePhone', label: 'Mobile Phone' },
  { key: 'workPhone', label: 'Work Phone' },
  { key: 'homePhone', label: 'Home Phone' },
  { key: 'organization', label: 'Company / Organization' },
  { key: 'jobTitle', label: 'Job Title' },
  { key: 'street', label: 'Street Address' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State / Region' },
  { key: 'postalCode', label: 'Postal / ZIP Code' },
  { key: 'country', label: 'Country' },
  { key: 'website', label: 'Website / URL' },
  { key: 'birthday', label: 'Birthday' },
  { key: 'notes', label: 'Notes' },
];

export default function CsvToVcfConverterClient() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [sheetsData, setSheetsData] = useState(null);
  const [activeSheet, setActiveSheet] = useState('');
  const [mapping, setMapping] = useState({});
  const [version, setVersion] = useState('3.0');

  const [vcfResult, setVcfResult] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Upload a .csv or .xlsx contact list to map fields and generate a multi-contact vCard (.vcf) file.'
  );

  const currentSheetObj = useMemo(() => {
    if (!sheetsData || !activeSheet) return null;
    return sheetsData.sheets[activeSheet] || null;
  }, [sheetsData, activeSheet]);

  function applySheet(sheetName, sheetsMap) {
    const target = sheetsMap[sheetName];
    if (!target) return;
    setActiveSheet(sheetName);
    setMapping(autoMapContactHeaders(target.headers));
    setVcfResult(null);
  }

  async function handleFileSelected(file) {
    setIsBusy(true);
    setError('');
    setVcfResult(null);
    try {
      const lowerName = file.name.toLowerCase();
      if (lowerName.endsWith('.csv') || lowerName.endsWith('.tsv') || lowerName.endsWith('.txt')) {
        const text = await file.text();
        const parsed = parseCsv(text);
        const map = { Contacts: { headers: parsed.headers, rows: parsed.rows } };
        setSelectedFile(file);
        setSheetsData({ sheetNames: ['Contacts'], sheets: map });
        applySheet('Contacts', map);
        setStatusMessage(
          `Loaded ${parsed.rows.length.toLocaleString()} contacts from ${file.name}. Review column mapping and convert.`
        );
      } else {
        const parsed = await readSpreadsheetFile(file);
        setSelectedFile(file);
        setSheetsData(parsed);
        const first = parsed.sheetNames[0];
        applySheet(first, parsed.sheets);
        setStatusMessage(
          `Loaded ${parsed.sheets[first].rows.length.toLocaleString()} contacts from ${file.name}. Review column mapping and convert.`
        );
      }
    } catch (err) {
      setSheetsData(null);
      setActiveSheet('');
      setError(err.message || 'Unable to parse contact spreadsheet.');
    } finally {
      setIsBusy(false);
    }
  }

  function handleLoadSample() {
    setError('');
    setVcfResult(null);
    const parsed = parseCsv(SAMPLE_CONTACTS_CSV);
    const map = { Contacts: { headers: parsed.headers, rows: parsed.rows } };
    setSelectedFile({ name: 'sample-contacts.csv', size: SAMPLE_CONTACTS_CSV.length });
    setSheetsData({ sheetNames: ['Contacts'], sheets: map });
    applySheet('Contacts', map);
    setStatusMessage('Loaded sample 3-contact CSV. Click "Convert to .VCF" to generate vCards.');
  }

  function handleDownloadTemplate() {
    downloadBlob(SAMPLE_CONTACTS_CSV, 'techolyze-contacts-template.csv', 'text/csv;charset=utf-8');
  }

  function handleClear() {
    setSelectedFile(null);
    setSheetsData(null);
    setActiveSheet('');
    setMapping({});
    setVcfResult(null);
    setError('');
    setStatusMessage(
      'Upload a .csv or .xlsx contact list to map fields and generate a multi-contact vCard (.vcf) file.'
    );
  }

  function handleConvert() {
    if (!currentSheetObj) return;
    setError('');
    try {
      const hasAnyIdentity =
        mapping.fullName ||
        mapping.firstName ||
        mapping.lastName ||
        mapping.email ||
        mapping.mobilePhone ||
        mapping.workPhone ||
        mapping.organization;

      if (!hasAnyIdentity) {
        throw new Error('Please map at least one name, email, phone, or company column.');
      }

      const res = rowsToVcf(currentSheetObj.rows, mapping, { version });
      setVcfResult(res);
      setStatusMessage(
        `Generated vCard ${version} file with ${res.contactCount.toLocaleString()} contacts${res.skippedCount ? ` (${res.skippedCount} skipped)` : ''}.`
      );
    } catch (err) {
      setVcfResult(null);
      setError(err.message || 'CSV to VCF conversion failed.');
    }
  }

  function handleDownload() {
    if (!vcfResult) return;
    const baseName = (selectedFile?.name || 'contacts').replace(/\.(csv|tsv|xlsx|xls|ods)$/i, '');
    downloadBlob(vcfResult.text, `${baseName}.vcf`, 'text/vcard;charset=utf-8');
  }

  const metrics = useMemo(() => {
    if (!vcfResult) return [];
    return [
      { label: 'Contacts Generated', value: vcfResult.contactCount.toLocaleString() },
      { label: 'Skipped Rows', value: vcfResult.skippedCount.toLocaleString() },
      { label: 'vCard Version', value: `v${version}` },
      { label: 'VCF Size', value: `${vcfResult.text.length.toLocaleString()} B` },
    ];
  }, [vcfResult, version]);

  return (
    <BinaryConverterShell
      badge="Contacts & Address Book"
      title="CSV & Excel to VCF (vCard) Converter"
      description="Convert CSV or Excel (.xlsx) contact lists into universal multi-contact vCard (.vcf) files ready for iPhone, Android, macOS Contacts, and Google Contacts import."
      accept=".csv,.tsv,.xlsx,.xls,.ods"
      fileHint="Supports UTF-8 CSV, Google/Outlook CSV exports, and Excel (.xlsx / .xls) spreadsheets."
      selectedFile={selectedFile}
      onFileSelected={handleFileSelected}
      onLoadSample={handleLoadSample}
      onClear={handleClear}
      onConvert={handleConvert}
      canConvert={Boolean(currentSheetObj)}
      convertLabel="Convert to .VCF"
      isBusy={isBusy}
      canDownload={Boolean(vcfResult)}
      onDownload={handleDownload}
      downloadLabel="Download .VCF"
      copyText={vcfResult?.text || ''}
      metrics={metrics}
      previewText={vcfResult?.text || ''}
      previewTitle="Generated vCard (.VCF) Preview"
      warnings={vcfResult?.warnings || []}
      error={error}
      statusMessage={statusMessage}
      trustText="100% Secure: Contact spreadsheets and generated vCards stay locally inside your browser."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <p className="text-xs text-zinc-400">
          Need a clean contact template? Download our ready-to-fill CSV template.
        </p>
        <button
          type="button"
          onClick={handleDownloadTemplate}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
        >
          Download CSV Template
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vcf-version-select" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            vCard Format Version
          </label>
          <select
            id="vcf-version-select"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
          >
            <option value="3.0">vCard 3.0 (Best Compatibility: iOS, Android, Outlook)</option>
            <option value="4.0">vCard 4.0 (Modern RFC 6350 Standard)</option>
          </select>
        </div>

        {sheetsData && sheetsData.sheetNames.length > 1 && (
          <div>
            <label htmlFor="vcf-sheet-select" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Excel Worksheet
            </label>
            <select
              id="vcf-sheet-select"
              value={activeSheet}
              onChange={(e) => applySheet(e.target.value, sheetsData.sheets)}
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            >
              {sheetsData.sheetNames.map((name) => (
                <option key={name} value={name}>
                  {name} ({sheetsData.sheets[name].rows.length} rows)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {currentSheetObj && (
        <>
          <div className="mt-5 border-t border-zinc-800 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Contact Field Mapping (Auto-detected from {currentSheetObj.headers.length} columns)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CONTACT_MAPPING_FIELDS.map((field) => (
                <label key={field.key} className="block text-xs font-semibold text-zinc-300">
                  {field.label}
                  <select
                    value={mapping[field.key] || ''}
                    onChange={(e) =>
                      setMapping((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-sm font-normal text-zinc-100"
                  >
                    <option value="">-- Skip --</option>
                    {currentSheetObj.headers.map((h) => (
                      <option key={`${field.key}-${h}`} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          {vcfResult?.previewContacts && (
            <DataPreviewTable
              headers={['Full Name', 'Email', 'Mobile Phone', 'Organization', 'Job Title']}
              rows={vcfResult.previewContacts}
              title="Mapped Contacts Preview"
              maxRows={12}
            />
          )}
        </>
      )}
    </BinaryConverterShell>
  );
}
