import CsvToVcfConverterClient from '@/components/converters/CsvToVcfConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/csv-to-vcf';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'CSV & Excel to VCF (vCard) Converter Online Free | Techolyze',
  description:
    'Convert CSV or Excel (.xlsx, .xls) contact spreadsheets into multi-contact vCard (.vcf) files for iPhone, Android, macOS Contacts, and Google Contacts. Zero uploads.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'CSV & Excel to VCF (vCard) Converter Online Free',
    description:
      'Map CSV or Excel contact columns and generate vCard 3.0 or 4.0 (.vcf) address books locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'CSV to VCF Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV & Excel to VCF (vCard) Converter Free | Techolyze',
    description:
      'Turn CSV or Excel contact lists into .vcf vCard files for iOS, Android, and Outlook locally.',
  },
};

const faqs = [
  {
    question: 'Should I choose vCard 3.0 or vCard 4.0?',
    answer:
      'Choose vCard 3.0 for maximum compatibility across Apple iOS/iCloud, Android Contacts, macOS Contacts, and Microsoft Outlook. Choose vCard 4.0 only if your target CRM or modern CardDAV server specifically requires RFC 6350.',
  },
  {
    question: 'Can I upload an Excel (.xlsx) file directly without saving as CSV first?',
    answer:
      'Yes. This converter accepts .csv, .tsv, .xlsx, .xls, and .ods spreadsheets directly, and supports multi-sheet Excel workbooks.',
  },
  {
    question: 'What if my spreadsheet only has a Full Name column instead of First Name and Last Name?',
    answer:
      'If you map only Full Name, the converter automatically splits it into structured N (Last;First) and FN fields. Likewise, if you map First Name and Last Name without Full Name, it combines them into FN automatically.',
  },
  {
    question: 'Will one .vcf file import all contacts onto my iPhone or Android phone?',
    answer:
      'Yes. Both iOS and Android support importing multi-contact .vcf files containing hundreds or thousands of BEGIN:VCARD blocks in a single tap.',
  },
];

export default function CsvToVcfPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="CSV & Excel to VCF (vCard) Converter"
        appDescription="Convert CSV and Excel (.xlsx, .xls) contact lists into multi-contact vCard 3.0 or 4.0 (.vcf) files locally in your browser."
        breadcrumbTitle="CSV to VCF Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="CSV to VCF Converter" />
      <CsvToVcfConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert CSV or Excel Contacts to VCF (vCard)"
        steps={[
          {
            title: 'Upload .CSV or .XLSX Contact List',
            body: 'Drop your spreadsheet (or download our CSV template) to inspect headers locally in your browser.',
          },
          {
            title: 'Pick vCard Version (3.0 or 4.0)',
            body: 'Keep vCard 3.0 for universal iPhone, Android, and Outlook compatibility, or switch to vCard 4.0.',
          },
          {
            title: 'Verify Auto-Mapped Fields',
            body: 'Check the automatically matched columns for Name, Email, Mobile/Work/Home Phone, Company, Job Title, Address, and Notes.',
          },
          {
            title: 'Generate & Download .VCF',
            body: 'Click Convert to .VCF, inspect the generated cards, and download your single multi-contact .vcf file.',
          },
        ]}
        howItWorksTitle="Building Standards-Compliant Multi-Contact vCards"
        howItWorksParagraphs={[
          'Mobile operating systems and email clients rely on structured vCard properties (FN, N, TEL;TYPE=CELL, EMAIL;TYPE=WORK, ADR) rather than arbitrary spreadsheet column names. Simply renaming a .csv file to .vcf does not work.',
          'Our converter maps your exact spreadsheet headers to RFC 2426 (vCard 3.0) or RFC 6350 (vCard 4.0) properties, escapes special punctuation and newlines, assigns unique UIDs, and outputs a single multi-contact .vcf file ready for iPhone, Android, iCloud, or Google Contacts.',
        ]}
        exampleTitle="CSV Contact Row vs. Generated vCard Output"
        inputExampleLabel="Input CSV Row"
        inputExampleCode={`First Name,Last Name,Email,Mobile Phone,Company,Job Title
Elena,Rostova,elena@northstar.example,+1-415-555-0192,Northstar Analytics,VP of Data Engineering`}
        outputExampleLabel="Generated vCard 3.0 (.VCF)"
        outputExampleCode={`BEGIN:VCARD
VERSION:3.0
FN:Elena Rostova
N:Rostova;Elena;;;
ORG:Northstar Analytics
TITLE:VP of Data Engineering
EMAIL;TYPE=INTERNET,WORK:elena@northstar.example
TEL;TYPE=CELL:+1-415-555-0192
END:VCARD`}
        specTitle="Supported Contact Field Mappings"
        specRows={[
          { field: 'Name', spec: 'Full Name, First Name, Last Name', notes: 'Auto-splits or combines FN and N so neither is ever blank.' },
          { field: 'Phones', spec: 'Mobile, Work, Home', notes: 'Emits TYPE=CELL, TYPE=WORK,VOICE, and TYPE=HOME,VOICE tags.' },
          { field: 'Emails', spec: 'Primary & Secondary Email', notes: 'Tagged as INTERNET,WORK and INTERNET,HOME.' },
          { field: 'Address & Org', spec: 'Street, City, State, ZIP, Country, ORG, TITLE', notes: 'Formatted into standard 7-part ADR and ORG properties.' },
        ]}
        useCasesTitle="Common CSV to VCF Use Cases"
        useCases={[
          'Importing a company directory or event attendee list from Excel straight onto an iPhone or Android device.',
          'Migrating customer contacts exported from a CRM into Apple Contacts or iCloud.',
          'Creating team phonebook .vcf bundles for onboarding new employees.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'To import onto an iPhone quickly, email the .vcf file to yourself or AirDrop it from Mac, then tap the attachment and choose "Add All Contacts".',
          'Need to convert an existing .vcf back into Excel or Google CSV? Use our VCF to CSV Converter.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="csv-to-vcf" />
    </>
  );
}
