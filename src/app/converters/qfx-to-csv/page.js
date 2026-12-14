import OfxFamilyToCsvConverterClient from '@/components/converters/OfxFamilyToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/qfx-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'QFX to CSV & Excel Converter Online Free (Quicken to CSV) | Techolyze',
  description:
    'Convert Quicken Web Connect (.qfx) bank and credit card statements into clean CSV or Microsoft Excel (.xlsx) spreadsheets locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'QFX to CSV & Excel Converter Online Free',
    description:
      'Extract Quicken .qfx financial transactions into CSV or Excel (.xlsx) spreadsheets privately in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'QFX to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QFX to CSV & Excel Converter Free | Techolyze',
    description: 'Convert Quicken .qfx files to CSV and Excel locally.',
  },
};

const faqs = [
  {
    question: 'What is a .qfx file?',
    answer:
      'QFX is Quicken’s Web Connect format—technically an OFX 1.x/2.x banking file tagged with an Intuit Financial Institution ID (<INTU.BID>). Our converter extracts all transactions inside .qfx files into clean CSV or Excel tables.',
  },
  {
    question: 'Does this work for Quicken credit card .qfx downloads?',
    answer:
      'Yes. Both bank checking/savings (<BANKMSGSRSV1>) and credit card (<CREDITCARDMSGSRSV1>) .qfx statements are supported.',
  },
  {
    question: 'Can I save the output as a native Excel .xlsx file?',
    answer:
      'Yes. Click Export as Excel (.XLSX) to download a formatted Excel workbook with a Summary sheet.',
  },
  {
    question: 'Is my Quicken statement uploaded to any server?',
    answer:
      'No. All file reading and conversion happen locally inside your browser.',
  },
];

export default function QfxToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="QFX to CSV & Excel Converter"
        appDescription="Convert Quicken Web Connect (.qfx) files into clean CSV or Excel (.xlsx) spreadsheets locally in your browser."
        breadcrumbTitle="QFX to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="QFX to CSV Converter" />
      <OfxFamilyToCsvConverterClient variant="qfx" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert a Quicken .QFX File to CSV or Excel"
        steps={[
          { title: 'Upload .QFX File', body: 'Drop your Quicken Web Connect (.qfx) export from your bank into the dropzone.' },
          { title: 'Select Date & CSV Format', body: 'Pick US, ISO, or European dates and Comma, Semicolon, or Tab delimiters.' },
          { title: 'Verify Transaction Table', body: 'Inspect payees, memos, check numbers, and debit/credit totals in the preview.' },
          { title: 'Download .CSV or .XLSX', body: 'Save your CSV file or export directly as an Excel (.xlsx) workbook.' },
        ]}
        howItWorksTitle="Opening Quicken .QFX Statements in Spreadsheets"
        howItWorksParagraphs={[
          'Many US and Canadian banks offer Quicken (.qfx) downloads for personal finance software, but spreadsheet tools like Excel and Google Sheets cannot parse QFX SGML blocks directly.',
          'Our QFX converter reads the underlying OFX transaction list locally in your browser, separates inflows and outflows into dedicated Credit and Debit columns, and generates clean CSV or .xlsx files ready for budgeting or tax prep.',
        ]}
        exampleTitle="QFX Input vs. CSV Output"
        inputExampleLabel="Input .QFX <STMTTRN>"
        inputExampleCode={`<STMTTRN>
  <TRNTYPE>CHECK
  <DTPOSTED>20260314120000
  <TRNAMT>-950.00
  <CHECKNUM>1042
  <NAME>OFFICE LEASE PARTNERS
</STMTTRN>`}
        outputExampleLabel="Exported CSV Row"
        outputExampleCode={`Date,Type,Name / Payee,Amount,Debit,Credit,Check #
03/14/2026,CHECK,OFFICE LEASE PARTNERS,-950.00,950.00,,1042`}
        specTitle="QFX Export Capabilities"
        specRows={[
          { field: 'Input Format', spec: 'Quicken .qfx (SGML & XML)', notes: 'Supports checking, savings, and credit cards.' },
          { field: 'Output Formats', spec: '.CSV, .TSV, .XLSX', notes: 'Excel export includes auto-fitted columns and Summary tab.' },
          { field: 'Metadata', spec: 'FITID, CHECKNUM, CURDEF, ACCTID', notes: 'Preserves full bank reference IDs.' },
          { field: 'Privacy', spec: 'Zero Server Upload', notes: 'Runs strictly in browser memory.' },
        ]}
        useCasesTitle="Common QFX to CSV Use Cases"
        useCases={[
          'Switching from Quicken to Excel, Google Sheets, Monarch, or YNAB.',
          'Sharing readable credit card transaction tables with an accountant at tax time.',
          'Converting .qfx bank files into QuickBooks .qbo via CSV to QBO.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Need to move a .qfx bank file into QuickBooks? Convert QFX to CSV here, then upload that CSV into our CSV to QBO Converter.',
          'Keep Include UTF-8 BOM checked so accented merchant names open cleanly in Windows Excel.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="qfx-to-csv" />
    </>
  );
}
