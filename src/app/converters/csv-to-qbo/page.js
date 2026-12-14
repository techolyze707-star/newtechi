import CsvToQboConverterClient from '@/components/converters/CsvToQboConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/csv-to-qbo';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'CSV & Excel to QBO Converter Online Free (QuickBooks Web Connect) | Techolyze',
  description:
    'Convert bank CSV or Excel (.xlsx) statements into QuickBooks Web Connect (.qbo) files locally in your browser. Zero uploads, checking/savings/credit card support.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'CSV & Excel to QBO Converter Online Free',
    description:
      'Turn bank CSV or Excel downloads into QuickBooks-ready .qbo Web Connect files without uploading sensitive financial statements.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'CSV to QBO Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV & Excel to QBO Converter Free | Techolyze',
    description: 'Convert CSV & Excel bank statements into .qbo files locally.',
  },
};

const faqs = [
  {
    question: 'Why does QuickBooks ask for a .qbo file instead of CSV?',
    answer:
      'QuickBooks Web Connect uses the OFX-based .qbo format with bank routing IDs, Intuit Bank IDs (INTU.BID), unique FITID transaction IDs, and standardized date tags so Bank Feeds import cleanly without manual column remapping every month.',
  },
  {
    question: 'Does this support separate Debit and Credit columns?',
    answer:
      'Yes. You can either map a single signed Amount column (negative for expenses, positive for deposits) or map separate Debit and Credit columns—plus toggle Invert Sign (+/-) for credit card statements.',
  },
  {
    question: 'What Intuit Bank ID (INTU.BID) should I enter?',
    answer:
      'The default 3000 works with most QuickBooks Online and QuickBooks Desktop bank feed imports. If your bank requires a specific Intuit FID/BID, you can type it into the INTU.BID field.',
  },
  {
    question: 'Is my bank statement uploaded to any server?',
    answer:
      'Never. All spreadsheet parsing and .qbo generation execute 100% locally in your browser memory.',
  },
];

export default function CsvToQboPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="CSV & Excel to QBO Converter"
        appDescription="Convert bank CSV and Excel (.xlsx) statements into QuickBooks Web Connect (.qbo) files locally in your browser."
        breadcrumbTitle="CSV to QBO Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="CSV to QBO Converter" />
      <CsvToQboConverterClient />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Bank CSV or Excel to QBO"
        steps={[
          { title: 'Upload Bank .CSV or .XLSX', body: 'Drop your bank or credit card export (.csv, .xlsx, or .xls) into the browser.' },
          { title: 'Set Account Type & Bank IDs', body: 'Choose Checking, Savings, or Credit Card, and verify Currency and Intuit BID (default 3000).' },
          { title: 'Verify Auto-Mapped Columns', body: 'Confirm Date, Payee, Memo, Check #, and either signed Amount or separate Debit/Credit columns.' },
          { title: 'Generate & Import .QBO', body: 'Download your .qbo file and upload it inside QuickBooks Online (Transactions -> Upload file) or Desktop Web Connect.' },
        ]}
        howItWorksTitle="Building Compliant QuickBooks Web Connect (.QBO) Files"
        howItWorksParagraphs={[
          'QuickBooks Web Connect expects OFX 1.02 SGML wrapped with an OFXHEADER:100 preamble, <INTU.BID> bank identifier, <BANKMSGSRSV1> or <CREDITCARDMSGSRSV1> envelope, and <STMTTRN> blocks containing deterministic <FITID> keys to prevent duplicate imports.',
          'Our converter strips currency symbols and parentheses negatives from CSV or Excel cells, builds valid YYYYMMDD timestamps, and outputs a clean .qbo file directly in browser memory.',
        ]}
        exampleTitle="Bank CSV vs. QuickBooks .QBO Output"
        inputExampleLabel="Input Bank CSV"
        inputExampleCode={`Date,Payee,Memo,Amount,Check Number
2026-03-05,STRIPE PAYOUT,Weekly settlement,4250.00,
2026-03-09,AMAZON WEB SERVICES,Cloud hosting,-184.50,`}
        outputExampleLabel="Generated .QBO (OFX 1.02 SGML)"
        outputExampleCode={`OFXHEADER:100
DATA:OFXSGML
VERSION:102
<OFX>
  <BANKMSGSRSV1>
    <STMTTRN>
      <TRNTYPE>CREDIT
      <DTPOSTED>20260305120000
      <TRNAMT>4250.00
      <FITID>2026030500001
      <NAME>STRIPE PAYOUT
    </STMTTRN>
...`}
        specTitle="Supported QBO Statement Options"
        specRows={[
          { field: 'Account Types', spec: 'CHECKING, SAVINGS, CREDITCARD', notes: 'Emits BANKACCTFROM or CCACCTFROM envelope automatically.' },
          { field: 'Amounts', spec: 'Signed or Split Debit/Credit', notes: 'Handles $, commas, and (125.00) accounting negatives.' },
          { field: 'Duplicate Guard', spec: 'Deterministic <FITID>', notes: 'Generates unique per-row transaction IDs.' },
          { field: 'Privacy', spec: 'Zero Server Upload', notes: 'Safe for client books and CPA workflows.' },
        ]}
        useCasesTitle="Common CSV to QBO Use Cases"
        useCases={[
          'Importing historical bank statements older than 90 days when banks only offer CSV downloads.',
          'Converting PayPal, Stripe, Wise, or credit union Excel exports for QuickBooks Bank Feeds.',
          'Reconciling client accounts during tax preparation without buying expensive desktop converter licenses.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If QuickBooks shows deposits as expenses on a credit card import, check the Invert Sign (+/-) option before generating.',
          'Need QuickBooks Desktop .iif instead? Try our CSV to IIF Converter.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="csv-to-qbo" />
    </>
  );
}
