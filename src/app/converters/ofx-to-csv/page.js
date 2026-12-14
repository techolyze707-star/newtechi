import OfxFamilyToCsvConverterClient from '@/components/converters/OfxFamilyToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ofx-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'OFX to CSV & Excel Converter Online Free (Bank Statements) | Techolyze',
  description:
    'Convert Open Financial Exchange (.ofx) bank and credit card statements into clean CSV or Microsoft Excel (.xlsx) spreadsheets locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'OFX to CSV & Excel Converter Online Free',
    description:
      'Parse OFX 1.x SGML and OFX 2.x XML bank files into CSV or Excel (.xlsx) with Debit/Credit columns and zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'OFX to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OFX to CSV & Excel Converter Free | Techolyze',
    description: 'Convert .ofx bank statement downloads to CSV and Excel locally.',
  },
};

const faqs = [
  {
    question: 'Does this support both OFX 1.x (SGML) and OFX 2.x (XML) files?',
    answer:
      'Yes. Both older unclosed SGML tags (<TRNAMT>-45.00) and modern closed XML tags (<TRNAMT>-45.00</TRNAMT>) are parsed cleanly for checking, savings, and credit card accounts.',
  },
  {
    question: 'Can I export the parsed OFX file directly as an Excel (.xlsx) workbook?',
    answer:
      'Yes. After uploading your .ofx file, click Download .CSV or click Export as Excel (.XLSX) for a formatted spreadsheet with a Summary sheet.',
  },
  {
    question: 'What columns are included in the CSV export?',
    answer:
      'Every transaction exports Date, Type, Name / Payee, Memo, Amount, Debit, Credit, Check #, FITID, Account ID, and Currency.',
  },
  {
    question: 'Is my OFX statement sent to a server?',
    answer:
      'Never. Parsing and export run 100% locally in your browser.',
  },
];

export default function OfxToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="OFX to CSV & Excel Converter"
        appDescription="Convert Open Financial Exchange (.ofx) bank and credit card statements into CSV or Excel (.xlsx) spreadsheets locally."
        breadcrumbTitle="OFX to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="OFX to CSV Converter" />
      <OfxFamilyToCsvConverterClient variant="ofx" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert an OFX Bank File to CSV or Excel"
        steps={[
          { title: 'Upload .OFX File', body: 'Drop your .ofx statement exported from your bank, credit union, or brokerage.' },
          { title: 'Pick Date & Delimiter Options', body: 'Choose US, ISO, or European date formatting and Comma, Semicolon, or Tab separation.' },
          { title: 'Review Credit & Debit Totals', body: 'Check the parsed metrics bar and interactive transaction preview table.' },
          { title: 'Download .CSV or .XLSX', body: 'Save your clean CSV or click Export as Excel (.XLSX).' },
        ]}
        howItWorksTitle="Decoding Open Financial Exchange (.OFX) Statements"
        howItWorksParagraphs={[
          'Open Financial Exchange (.ofx) is the standard banking export format supported by Chase, Bank of America, Citi, UK/EU banks, and personal finance tools like GnuCash and MoneyWiz.',
          'Because OFX stores transactions inside nested SGML or XML <STMTTRN> blocks, Excel cannot tabulate them natively. Our parser extracts every field locally, splits positive credits and negative debits, and produces clean spreadsheets in one click.',
        ]}
        exampleTitle="OFX Input vs. CSV Output"
        inputExampleLabel="Input .OFX Block"
        inputExampleCode={`<STMTTRN>
  <TRNTYPE>CREDIT
  <DTPOSTED>20260305120000
  <TRNAMT>4250.00
  <FITID>20260305001
  <NAME>STRIPE PAYOUT
</STMTTRN>`}
        outputExampleLabel="Exported CSV Row"
        outputExampleCode={`Date,Type,Name / Payee,Amount,Debit,Credit,FITID
03/05/2026,CREDIT,STRIPE PAYOUT,4250.00,,4250.00,20260305001`}
        specTitle="Supported OFX Features"
        specRows={[
          { field: 'Standards', spec: 'OFX 1.02 SGML & OFX 2.x XML', notes: 'Handles both unclosed SGML tags and strict XML.' },
          { field: 'Statement Types', spec: 'BANKMSGSRSV1 & CREDITCARDMSGSRSV1', notes: 'Works for checking, savings, and credit cards.' },
          { field: 'Exports', spec: '.CSV, .TSV, .XLSX', notes: 'UTF-8 BOM keeps international payee names clean in Excel.' },
          { field: 'Security', spec: '100% Client-Side', notes: 'Account numbers and balances remain private.' },
        ]}
        useCasesTitle="Common OFX to CSV Use Cases"
        useCases={[
          'Analyzing personal or business bank exports in Excel, Google Sheets, or Power BI.',
          'Preparing categorized expense tables for tax accountants.',
          'Converting .ofx files to CSV before importing into Wave, FreshBooks, or YNAB.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your bank provides European dates, switch Date Format to EU (DD/MM/YYYY) or ISO (YYYY-MM-DD).',
          'Need QuickBooks Web Connect (.qbo) instead? Edit your CSV and convert via CSV to QBO.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="ofx-to-csv" />
    </>
  );
}
