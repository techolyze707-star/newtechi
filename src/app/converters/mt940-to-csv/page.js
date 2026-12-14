import Mt940ToCsvConverterClient from '@/components/converters/Mt940ToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/mt940-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'SWIFT MT940 to CSV & Excel Converter Online Free (.sta / .mt940) | Techolyze',
  description:
    'Convert SWIFT MT940 (.sta, .mt940, .940, .txt) corporate & SEPA bank statements into clean CSV or Excel (.xlsx) spreadsheets locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'SWIFT MT940 to CSV & Excel Converter Online Free',
    description:
      'Parse :61: statement lines, :86: remittance narratives, IBANs, and opening/closing balances from MT940 files into CSV or Excel.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'MT940 to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SWIFT MT940 to CSV & Excel Converter Free | Techolyze',
    description: 'Convert SWIFT MT940 (.sta/.mt940) bank statements to CSV and Excel locally.',
  },
};

const faqs = [
  {
    question: 'Which MT940 file extensions and European banks are supported?',
    answer:
      'Any standard SWIFT MT940 export (.sta, .mt940, .940, or .txt) from Dutch, German, Swiss, Austrian, UK, or international corporate banks—including ING, Rabobank, ABN AMRO, Deutsche Bank, Commerzbank, and UBS—is supported.',
  },
  {
    question: 'Does it parse multi-line :86: remittance descriptions and structured ?20/?32 subfields?',
    answer:
      'Yes. Continuation lines beneath :86: are joined automatically and structured SEPA field markers (such as ?20, ?32) are cleaned into readable descriptions.',
  },
  {
    question: 'Are comma decimal amounts (e.g. 2450,50) converted properly for Excel?',
    answer:
      'Yes. SWIFT MT940 uses comma decimals in :60F:, :61:, and :62F: tags. Our parser converts them to numeric values, splits Debit and Credit columns, and formats 2-decimal amounts cleanly.',
  },
  {
    question: 'Is my corporate IBAN and statement data kept private?',
    answer:
      'Yes. All SWIFT MT940 parsing runs 100% locally in your browser with zero uploads.',
  },
];

export default function Mt940ToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="SWIFT MT940 to CSV & Excel Converter"
        appDescription="Convert SWIFT MT940 (.sta, .mt940, .940) bank statements into CSV or Excel (.xlsx) spreadsheets locally in your browser."
        breadcrumbTitle="MT940 to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="MT940 to CSV Converter" />
      <Mt940ToCsvConverterClient />
      <BinaryGuideLayout
        quickStartTitle="How to Convert a SWIFT MT940 Statement to CSV or Excel"
        steps={[
          { title: 'Upload .STA / .MT940 File', body: 'Drop your SWIFT MT940 bank export (.sta, .mt940, .940, .txt) or paste raw tags.' },
          { title: 'Pick Regional Date & CSV Options', body: 'Choose ISO (YYYY-MM-DD), European (DD/MM/YYYY), or US dates and Comma or Semicolon (EU Excel) delimiter.' },
          { title: 'Inspect Balances & Lines', body: 'Review Credits, Debits, Closing Balance, and parsed :61:/:86: rows in the preview table.' },
          { title: 'Download .CSV or .XLSX', body: 'Save your CSV/TSV file or export a formatted Excel (.xlsx) workbook with a Summary tab.' },
        ]}
        howItWorksTitle="Decoding SWIFT MT940 Bank Statement Tags"
        howItWorksParagraphs={[
          'SWIFT MT940 is the standard electronic account statement format across Europe and global corporate banking, encoding account IBAN (:25:), opening balance (:60F:), statement lines (:61:), multi-line remittance details (:86:), and closing balance (:62F:) in compact fixed tags.',
          'Our parser decodes YYMMDD value dates, C/D/RC/RD debit-credit indicators, comma-formatted amounts, SWIFT transaction type codes (such as NTRF and NDDT), and multi-line :86: descriptions into clean Excel and ERP-ready tables.',
        ]}
        exampleTitle="MT940 Input vs. CSV Output"
        inputExampleLabel="Input SWIFT MT940"
        inputExampleCode={`:25:DE89370400440532013000
:60F:C260301EUR12500,00
:61:2603050305C2450,50NTRFNONREF//INV-2026-88
:86:SEPA CREDIT TRANSFER CLIENT ACME GMBH
:62F:C260331EUR14950,50`}
        outputExampleLabel="Exported CSV Row"
        outputExampleCode={`Value Date,D/C,Amount,Debit,Credit,Currency,SWIFT Type,Reference,Description (:86:)
2026-03-05,C,2450.50,,2450.50,EUR,NTRF,NONREF//INV-2026-88,SEPA CREDIT TRANSFER CLIENT ACME GMBH`}
        specTitle="Supported SWIFT MT940 Tags"
        specRows={[
          { field: ':20: / :25:', spec: 'Statement Ref & IBAN', notes: 'Captured in summary sheet and Account / IBAN column.' },
          { field: ':60F: / :62F:', spec: 'Opening & Closing Balances', notes: 'Parses D/C sign, YYMMDD date, ISO currency, and amount.' },
          { field: ':61:', spec: 'Value Date, D/C, Amount, Type, Ref', notes: 'Handles C, D, RC, RD reversal codes and comma decimals.' },
          { field: ':86:', spec: 'Multi-Line Remittance Details', notes: 'Joins wrapped lines and cleans ?20/?32 subfields.' },
        ]}
        useCasesTitle="Common MT940 to CSV Use Cases"
        useCases={[
          'Importing European bank statements into Excel, Exact, Twinfield, DATEV, Xero, or SAP.',
          'Auditing SEPA incoming wire references and IBAN payouts in spreadsheets.',
          'Converting corporate MT940 archives into CSV before loading into QuickBooks via CSV to QBO.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'In German or Dutch Microsoft Excel, select Semicolon (;) as the CSV Delimiter or click Export as Excel (.XLSX) directly.',
          'Need to import those transactions into QuickBooks Online? Use CSV to QBO next.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="accounting" currentSlug="mt940-to-csv" />
    </>
  );
}
