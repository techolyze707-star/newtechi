import IifToCsvConverterClient from '@/components/converters/IifToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/iif-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'IIF to CSV & Excel Converter Online Free (QuickBooks IIF) | Techolyze',
  description:
    'Convert QuickBooks Desktop .iif files (TRNS, SPL, CUST, VEND, ACCNT) into clean CSV or Excel (.xlsx) spreadsheets locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'IIF to CSV & Excel Converter Online Free',
    description:
      'Extract QuickBooks Desktop .iif tables into CSV or Excel (.xlsx) spreadsheets privately in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'IIF to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IIF to CSV & Excel Converter Free | Techolyze',
    description: 'Convert QuickBooks Desktop .iif files to CSV and Excel locally.',
  },
};

const faqs = [
  {
    question: 'Does this support multi-table .iif files (TRNS, SPL, CUST, VEND, ACCNT)?',
    answer:
      'Yes. An IIF file often holds multiple record schemas in one file (such as !TRNS alongside !SPL, or !CUST alongside !VEND). The converter detects every !HEADER table and lets you switch between them and export each cleanly.',
  },
  {
    question: 'Why not just rename .iif to .csv?',
    answer:
      'IIF files are tab-delimited and mix multiple unrelated header definitions (!TRNS, !SPL, !ENDTRNS) in the same file. Opening them directly in Excel misaligns columns. Our parser splits each record type cleanly using its exact !HEADER columns.',
  },
  {
    question: 'Can I convert edited CSV or Excel sheets back into .iif?',
    answer:
      'Yes. Use our companion CSV to IIF Converter to build balanced double-entry QuickBooks Desktop .iif files.',
  },
  {
    question: 'Is my QuickBooks data private?',
    answer:
      'Yes. Zero files are uploaded—everything runs inside your browser.',
  },
];

export default function IifToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="IIF to CSV & Excel Converter"
        appDescription="Convert QuickBooks Desktop .iif files into clean CSV or Excel (.xlsx) tables locally in your browser."
        breadcrumbTitle="IIF to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="IIF to CSV Converter" />
      <IifToCsvConverterClient />
      <BinaryGuideLayout
        quickStartTitle="How to Convert QuickBooks IIF to CSV or Excel"
        steps={[
          { title: 'Upload .IIF File or Paste Text', body: 'Drop your QuickBooks Desktop .iif export into the browser.' },
          { title: 'Pick IIF Record Table', body: 'Select which IIF table (!TRNS, !SPL, !CUST, !VEND, !ACCNT) you want to inspect and export.' },
          { title: 'Choose CSV Delimiter & BOM', body: 'Keep Comma CSV with UTF-8 BOM or choose Semicolon/Tab.' },
          { title: 'Download .CSV or .XLSX', body: 'Download the clean table as CSV or click Export as Excel (.XLSX).' },
        ]}
        howItWorksTitle="Parsing Multi-Schema QuickBooks IIF Files"
        howItWorksParagraphs={[
          'Intuit Interchange Format (.iif) uses bang-prefixed header rows (!TRNS, !SPL, !CUST, !VEND) followed by tab-delimited data lines and !ENDTRNS markers. Because multiple schemas share one text file, spreadsheets scramble the columns when opened raw.',
          'Our parser reads every !HEADER definition dynamically, groups rows by record type, and outputs properly aligned CSV or .xlsx sheets for bookkeeping review or migration.',
        ]}
        exampleTitle="IIF Input vs. CSV Output"
        inputExampleLabel="Input .IIF (!TRNS)"
        inputExampleCode={`!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT
TRNS\t1\tDEPOSIT\t03/05/2026\tChecking\tSTRIPE PAYOUT\t4250.00`}
        outputExampleLabel="Exported CSV"
        outputExampleCode={`TRNSID,TRNSTYPE,DATE,ACCNT,NAME,AMOUNT
1,DEPOSIT,03/05/2026,Checking,STRIPE PAYOUT,4250.00`}
        specTitle="Supported IIF Record Types"
        specRows={[
          { field: '!TRNS / !SPL', spec: 'Transactions & Splits', notes: 'Separates header and split lines into clean tables.' },
          { field: '!CUST / !VEND', spec: 'Customer & Vendor Lists', notes: 'Exports contact directories for CRM or QuickBooks Online migration.' },
          { field: '!ACCNT / !INVITEM', spec: 'Chart of Accounts & Items', notes: 'Ideal for auditing account types and item lists.' },
          { field: 'Export Formats', spec: '.CSV, .TSV, .XLSX', notes: 'Includes auto-fitted column widths in Excel.' },
        ]}
        useCasesTitle="Common IIF to CSV Use Cases"
        useCases={[
          'Reviewing third-party payroll or POS .iif exports in Excel before importing into QuickBooks Desktop.',
          'Migrating Customer, Vendor, or Chart of Accounts lists from QuickBooks Desktop to QuickBooks Online or Xero.',
          'Debugging failed QuickBooks IIF imports by inspecting misaligned columns.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your .iif file has both TRNS and SPL rows, export each table separately using the IIF Record Table dropdown.',
          'Want to build a new .iif from Excel? Use CSV to IIF.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="iif-to-csv" />
    </>
  );
}
