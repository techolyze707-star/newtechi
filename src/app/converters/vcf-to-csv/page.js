import VcfToCsvConverterClient from '@/components/converters/VcfToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/vcf-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'VCF to CSV & Excel Converter Online Free (vCard to CSV / XLSX) | Techolyze',
  description:
    'Convert Apple iCloud, Android, Google, and Outlook vCard (.vcf) files into Google Contacts CSV, Outlook CSV, or Excel (.xlsx) spreadsheets locally in your browser.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'VCF to CSV & Excel Converter Online Free (vCard Contacts)',
    description:
      'Extract names, emails, phone numbers, and addresses from single or multi-contact .vcf files into CSV or Excel (.xlsx) with zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'VCF to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VCF to CSV & Excel Converter Online Free | Techolyze',
    description:
      'Convert vCard (.vcf) contact files to CSV or Excel (.xlsx) locally with full UTF-8 support.',
  },
};

const faqs = [
  {
    question: 'Does this support both single multi-contact .vcf files and many individual .vcf files?',
    answer:
      'Yes. You can upload one large iCloud/Android contacts.vcf file containing thousands of contacts, or select dozens of individual .vcf cards at once—they are combined into a single clean spreadsheet.',
  },
  {
    question: 'Are vCard 2.1 Quoted-Printable names with accents decoded properly?',
    answer:
      'Yes. Older Android and Outlook vCard 2.1 exports often encode accented names using Quoted-Printable UTF-8 (such as =C3=A9). Our decoder reconstructs multi-byte UTF-8 characters cleanly without garbled symbols.',
  },
  {
    question: 'Can I export directly in Google Contacts or Outlook CSV column format?',
    answer:
      'Yes. Choose between Standard All-Fields CSV, Google Contacts Import CSV, or Outlook Contacts Import CSV under Column Preset—or click Download .XLSX for a formatted Excel workbook.',
  },
  {
    question: 'Are my private contact phone numbers and emails uploaded?',
    answer:
      'Never. All vCard parsing and CSV/Excel generation execute locally in your browser.',
  },
];

export default function VcfToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="VCF to CSV & Excel Converter"
        appDescription="Convert vCard (.vcf) files (v2.1, v3.0, v4.0) into Standard CSV, Google Contacts CSV, Outlook CSV, or Excel (.xlsx) locally in your browser."
        breadcrumbTitle="VCF to CSV Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="VCF to CSV Converter" />
      <VcfToCsvConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert VCF (vCard) Contacts to CSV or Excel"
        steps={[
          {
            title: 'Upload .VCF File(s) or Paste Text',
            body: 'Drop one multi-contact .vcf export (from iCloud, iPhone, Android, or macOS) or select multiple individual .vcf files at once.',
          },
          {
            title: 'Choose CSV Preset & Delimiter',
            body: 'Pick Standard All-Fields, Google Contacts CSV, or Outlook CSV, and set Comma, Semicolon, or Tab delimiter.',
          },
          {
            title: 'Preview Parsed Contacts',
            body: 'Verify full names, split first/last names, emails, mobile/work/home phone numbers, companies, and addresses in the table preview.',
          },
          {
            title: 'Download .CSV or .XLSX',
            body: 'Click Download .CSV (with UTF-8 BOM for Excel) or Download .XLSX to save a formatted Excel spreadsheet.',
          },
        ]}
        howItWorksTitle="Handling vCard 2.1, 3.0 & 4.0 Exports Cleanly"
        howItWorksParagraphs={[
          'vCard (.vcf) files vary wildly across devices: iOS and macOS export vCard 3.0 with grouped properties like item1.TEL, Android phones frequently emit vCard 2.1 with Quoted-Printable soft line breaks (=\\r\\n) and bare parameters like TEL;CELL;VOICE, and modern systems use RFC 6350 vCard 4.0.',
          'Our parser normalizes all three versions in memory, decodes Quoted-Printable UTF-8 sequences byte-for-byte, separates Mobile, Work, and Home phone numbers, splits structured N and ADR fields, and formats clean CSV or Excel columns.',
        ]}
        exampleTitle="vCard (.VCF) Input vs. CSV Output"
        inputExampleLabel="Input vCard (v3.0)"
        inputExampleCode={`BEGIN:VCARD
VERSION:3.0
FN:Elena Rostova
N:Rostova;Elena;M.;Dr.;
ORG:Northstar Analytics
TITLE:VP of Data Engineering
EMAIL;TYPE=WORK:elena.rostova@northstar.example
TEL;TYPE=CELL:+1-415-555-0192
END:VCARD`}
        outputExampleLabel="Generated CSV Output"
        outputExampleCode={`Full Name,First Name,Last Name,Email,Mobile Phone,Organization,Job Title
Elena Rostova,Elena,Rostova,elena.rostova@northstar.example,+1-415-555-0192,Northstar Analytics,VP of Data Engineering`}
        specTitle="Extracted vCard Fields"
        specRows={[
          { field: 'FN & N', spec: 'Full, First, Last Name', notes: 'Derives Full Name automatically if only N is present.' },
          { field: 'TEL', spec: 'Mobile, Work, Home, Other', notes: 'Categorizes CELL/MOBILE, WORK, and HOME numbers into separate columns.' },
          { field: 'EMAIL', spec: 'Primary & Secondary Email', notes: 'Captures up to two distinct email addresses per contact.' },
          { field: 'ADR / ORG / TITLE', spec: 'Address, Company, Job Title', notes: 'Splits ADR into Street, City, State, Postal Code, and Country.' },
        ]}
        useCasesTitle="Common VCF to CSV Use Cases"
        useCases={[
          'Exporting iPhone or iCloud contacts into Excel for CRM import (HubSpot, Salesforce, Pipedrive).',
          'Converting Android .vcf address book backups into Google Contacts or Outlook CSV.',
          'Cleaning up duplicate phone numbers or auditing company directories in a spreadsheet.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If Excel strips leading zeros from phone numbers or ZIP codes when opening CSV, click Download .XLSX instead—Excel preserves string types natively in .xlsx workbooks.',
          'Need to go the other direction after editing your spreadsheet? Use our CSV to VCF Converter.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="vcf-to-csv" />
    </>
  );
}
