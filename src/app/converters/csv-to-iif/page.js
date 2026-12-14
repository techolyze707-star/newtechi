import CsvToIifConverterClient from '@/components/converters/CsvToIifConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/csv-to-iif';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'CSV & Excel to IIF Converter Online Free (QuickBooks Desktop) | Techolyze',
  description:
    'Convert CSV or Excel (.xlsx) transactions into balanced double-entry QuickBooks Desktop .iif files locally in your browser. Zero server uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'CSV & Excel to IIF Converter Online Free',
    description:
      'Generate balanced TRNS + SPL QuickBooks Desktop .iif import files from CSV or Excel spreadsheets in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'CSV to IIF Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV & Excel to IIF Converter Free | Techolyze',
    description: 'Convert CSV & Excel transactions into QuickBooks Desktop .iif files.',
  },
};

const faqs = [
  {
    question: 'Why does QuickBooks Desktop require balanced TRNS and SPL rows in an IIF file?',
    answer:
      'QuickBooks Desktop uses double-entry accounting: every transaction (TRNS) affecting your bank account must balance to zero with one or more offset split lines (SPL) assigned to an income or expense account. Enabling Balanced Double-Entry (SPL) creates those offset lines automatically.',
  },
  {
    question: 'Can I map a Category column from my CSV to the QuickBooks offset account?',
    answer:
      'Yes. Map your CSV Category/Account column to Offset Account / Category, and each transaction’s SPL line will use that exact QuickBooks account name (falling back to Default Expense or Income Offset when blank).',
  },
  {
    question: 'Are Excel (.xlsx / .xls) files supported directly?',
    answer:
      'Yes. Upload .csv, .xlsx, .xls, or .ods files directly without converting to CSV first.',
  },
  {
    question: 'Is my financial spreadsheet uploaded?',
    answer:
      'No. All mapping and .iif generation run locally in your browser.',
  },
];

export default function CsvToIifPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="CSV & Excel to IIF Converter"
        appDescription="Convert CSV and Excel (.xlsx) transaction spreadsheets into balanced QuickBooks Desktop .iif files locally in your browser."
        breadcrumbTitle="CSV to IIF Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="CSV to IIF Converter" />
      <CsvToIifConverterClient />
      <BinaryGuideLayout
        quickStartTitle="How to Convert CSV or Excel to QuickBooks IIF"
        steps={[
          { title: 'Upload .CSV or .XLSX File', body: 'Drop your transaction spreadsheet into the browser or click Load Sample.' },
          { title: 'Enter QuickBooks Account Names', body: 'Specify your QuickBooks Bank Account (e.g., Checking) and default Expense/Income offset accounts.' },
          { title: 'Verify Column Mapping', body: 'Confirm Date, Payee, Amount (or Debit/Credit), Category, Memo, and Check #.' },
          { title: 'Generate & Download .IIF', body: 'Click Generate .IIF File and import the result via File -> Utilities -> Import -> IIF Files in QuickBooks Desktop.' },
        ]}
        howItWorksTitle="Automated Double-Entry IIF Generation"
        howItWorksParagraphs={[
          'Hand-building QuickBooks Desktop .iif files in Excel is error-prone because every transaction requires tab-separated !TRNS, !SPL, and !ENDTRNS blocks where TRNS + SPL sums strictly to 0.00.',
          'Our converter formats dates to MM/DD/YYYY, normalizes signed or split Debit/Credit amounts, pairs every TRNS line with a balancing opposite-sign SPL line, and strips stray tabs or line breaks that break QuickBooks import.',
        ]}
        exampleTitle="CSV Row vs. Double-Entry IIF Output"
        inputExampleLabel="Input CSV Row"
        inputExampleCode={`Date,Payee,Memo,Amount,Check Number
2026-03-09,AMAZON WEB SERVICES,Cloud hosting,-184.50,`}
        outputExampleLabel="Generated .IIF Block"
        outputExampleCode={`!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO
!SPL\tSPLID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO
!ENDTRNS
TRNS\t1\tCHECK\t03/09/2026\tChecking\tAMAZON WEB SERVICES\t-184.50\t\tCloud hosting
SPL\t1\tCHECK\t03/09/2026\tUncategorized Expenses\tAMAZON WEB SERVICES\t184.50\t\tCloud hosting
ENDTRNS`}
        specTitle="QuickBooks IIF Output Specs"
        specRows={[
          { field: 'Delimiter', spec: 'Tab-Delimited (\\t) + CRLF', notes: 'Matches Intuit IIF specification.' },
          { field: 'Date Format', spec: 'MM/DD/YYYY', notes: 'Converted automatically from ISO, US, or Excel serial dates.' },
          { field: 'Double Entry', spec: 'TRNS + (-SPL) = 0.00', notes: 'Prevents "Transaction not in balance" import errors.' },
          { field: 'Input Support', spec: '.csv, .xlsx, .xls, .ods', notes: 'Handles currency symbols and parentheses negatives.' },
        ]}
        useCasesTitle="Common CSV to IIF Use Cases"
        useCases={[
          'Importing bank or credit card spreadsheets into older QuickBooks Desktop editions.',
          'Bulk-loading monthly Stripe, Square, or Shopify payout summaries into QuickBooks Desktop.',
          'Backfilling historical expense logs into QuickBooks without manual data entry.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Make sure the Bank Account and Offset Account names match your QuickBooks Chart of Accounts spelling to avoid creating duplicate accounts.',
          'Need QuickBooks Web Connect (.qbo) instead? Use our CSV to QBO Converter.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="csv-to-iif" />
    </>
  );
}
