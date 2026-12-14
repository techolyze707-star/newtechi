import OfxFamilyToCsvConverterClient from '@/components/converters/OfxFamilyToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/qbo-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'QBO to CSV & Excel Converter Online Free (Open .qbo in Excel) | Techolyze',
  description:
    'Convert QuickBooks Web Connect (.qbo) files into clean CSV or Microsoft Excel (.xlsx) spreadsheets locally in your browser. Zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'QBO to CSV & Excel Converter Online Free',
    description:
      'Extract QuickBooks .qbo bank transactions into CSV or .xlsx Excel workbooks with Debit/Credit splits and zero server uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'QBO to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QBO to CSV & Excel Converter Free | Techolyze',
    description: 'Open QuickBooks .qbo bank files in Excel or CSV locally.',
  },
};

const faqs = [
  {
    question: 'How do I open a QuickBooks .qbo file in Excel?',
    answer:
      'Upload your .qbo file here and click either Download .CSV or Export as Excel (.XLSX). All <STMTTRN> bank transactions are extracted into clean Date, Type, Payee, Memo, Amount, Debit, Credit, Check #, and FITID columns.',
  },
  {
    question: 'Does this support both checking/savings and credit card .qbo files?',
    answer:
      'Yes. Both BANKMSGSRSV1 bank statements and CREDITCARDMSGSRSV1 credit card statements—whether SGML 1.x or XML 2.x—are parsed automatically.',
  },
  {
    question: 'Can I convert a .qbo file to QuickBooks Desktop .iif instead?',
    answer:
      'Yes. Use our QBO to IIF Converter for direct QuickBooks Desktop .iif output.',
  },
  {
    question: 'Is my client bank data safe?',
    answer:
      'Yes. Parsing and CSV/Excel generation happen strictly inside your browser with zero uploads.',
  },
];

export default function QboToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="QBO to CSV & Excel Converter"
        appDescription="Convert QuickBooks Web Connect (.qbo) bank and credit card statements into CSV or Excel (.xlsx) spreadsheets locally."
        breadcrumbTitle="QBO to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="QBO to CSV Converter" />
      <OfxFamilyToCsvConverterClient variant="qbo" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert a QBO File to CSV or Excel"
        steps={[
          { title: 'Upload .QBO Statement', body: 'Drop any bank or credit card .qbo download into the converter or paste raw OFX/QBO text.' },
          { title: 'Select Date & CSV Format', body: 'Choose US (MM/DD/YYYY), ISO, or European dates and Comma, Semicolon, or Tab separation.' },
          { title: 'Inspect Totals & Table', body: 'Review transaction count, Total Credits, Total Debits, and every parsed line item in the live preview.' },
          { title: 'Download .CSV or .XLSX', body: 'Save a UTF-8 CSV file or click Export as Excel (.XLSX) for a native workbook with a Summary tab.' },
        ]}
        howItWorksTitle="Why Accountants Convert QBO to CSV & Excel"
        howItWorksParagraphs={[
          'Banks often supply QuickBooks Web Connect (.qbo) files that cannot be opened cleanly in Microsoft Excel without showing raw SGML tags.',
          'Our parser reads both OFX 1.x SGML and OFX 2.x XML <STMTTRN> records, separates outflows and inflows into Debit and Credit columns alongside signed Amount, and exports ready-to-audit CSV or .xlsx sheets in seconds.',
        ]}
        exampleTitle="QBO Input vs. CSV Output"
        inputExampleLabel="Input .QBO <STMTTRN>"
        inputExampleCode={`<STMTTRN>
  <TRNTYPE>DEBIT
  <DTPOSTED>20260309120000
  <TRNAMT>-184.50
  <FITID>20260309002
  <NAME>AMAZON WEB SERVICES
  <MEMO>Cloud hosting invoice #8812
</STMTTRN>`}
        outputExampleLabel="Exported CSV Row"
        outputExampleCode={`Date,Type,Name / Payee,Memo,Amount,Debit,Credit,FITID
03/09/2026,DEBIT,AMAZON WEB SERVICES,Cloud hosting invoice #8812,-184.50,184.50,,20260309002`}
        specTitle="Extracted QBO Fields"
        specRows={[
          { field: 'DTPOSTED', spec: 'US, ISO, or EU Date', notes: 'Normalized from YYYYMMDDHHMMSS bank timestamps.' },
          { field: 'TRNAMT', spec: 'Amount + Split Debit/Credit', notes: 'Preserves 2-decimal precision for reconciliation.' },
          { field: 'NAME & MEMO', spec: 'Payee & Description', notes: 'Strips tabs/newlines so CSV rows never break.' },
          { field: 'FITID & CHECKNUM', spec: 'Transaction & Check IDs', notes: 'Essential for audit trails and deduplication.' },
        ]}
        useCasesTitle="Common QBO to CSV Use Cases"
        useCases={[
          'Auditing bank feeds in Excel before importing into QuickBooks, Xero, or Wave.',
          'Reviewing monthly cash flow, credits, and debits during bookkeeping close.',
          'Fixing payees or dates in Excel before re-exporting via CSV to QBO.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your bank file uses .ofx or .qfx instead of .qbo, you can upload it directly here or use OFX to CSV / QFX to CSV.',
          'Use Export as Excel (.XLSX) to keep leading zeros in Account IDs and Check Numbers intact.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="qbo-to-csv" />
    </>
  );
}
