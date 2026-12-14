import ProteomicsConverterClient from '@/components/converters/ProteomicsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/mgf-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'MGF to CSV Converter Online Free (Mascot Peak List to CSV) | Techolyze',
  description:
    'Convert Mascot Generic Format (.mgf) MS/MS files into clean CSV peak lists or spectrum summaries locally in your browser. Zero server uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'MGF to CSV Converter Online Free',
    description:
      'Extract BEGIN IONS / END IONS spectra, precursor m/z, charge, RTINSECONDS, and peak pairs from .mgf into CSV.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'MGF to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MGF to CSV Converter Free | Techolyze',
    description: 'Convert Mascot .mgf MS/MS peak lists to CSV locally.',
  },
};

const faqs = [
  {
    question: 'What metadata does the MGF to CSV converter extract?',
    answer:
      'It extracts TITLE, PEPMASS (precursor m/z), CHARGE, RTINSECONDS, and SCANS alongside every m/z and intensity fragment peak pair.',
  },
  {
    question: 'Can I export one summary row per spectrum instead of every individual peak?',
    answer:
      'Yes. Switch CSV Export Mode to Spectrum Summary (TIC + Base Peak) to export one row per BEGIN IONS block.',
  },
  {
    question: 'Can I convert MGF to mzML XML instead?',
    answer:
      'Yes. Use our MGF to mzML Converter.',
  },
  {
    question: 'Is my proteomics data uploaded?',
    answer:
      'No. Processing executes completely in your browser.',
  },
];

export default function MgfToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="MGF to CSV Converter"
        appDescription="Convert Mascot Generic Format (.mgf) MS/MS peak lists into structured CSV tables locally in your browser."
        breadcrumbTitle="MGF to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="MGF to CSV Converter" />
      <ProteomicsConverterClient mode="mgf-to-csv" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert MGF to CSV"
        steps={[
          { title: 'Upload .MGF or Paste Spectra', body: 'Drop your Mascot Generic Format (.mgf) file or paste BEGIN IONS blocks.' },
          { title: 'Choose Peak List or Summary', body: 'Export every m/z + intensity peak or one summary row per spectrum with Base Peak and TIC.' },
          { title: 'Apply Intensity / Top-N Filters', body: 'Optionally filter out baseline noise peaks before exporting.' },
          { title: 'Download .CSV or .TSV', body: 'Open directly in Excel, R, or Python pandas.' },
        ]}
        howItWorksTitle="Structuring Plain-Text Mascot Peak Lists for Data Science"
        howItWorksParagraphs={[
          'MGF files group spectra into BEGIN IONS ... END IONS blocks with key=value headers mixed above space-separated m/z and intensity pairs—a layout that spreadsheets cannot filter or pivot natively.',
          'Our parser reads every spectrum block locally, pairs header metadata with its fragment ions, and writes tidy CSV or TSV rows ready for downstream statistics or visualization.',
        ]}
        exampleTitle="MGF Input vs. CSV Output"
        inputExampleLabel="Input .MGF"
        inputExampleCode={`BEGIN IONS
TITLE=BSA_Tryptic_Digest.101.101.2
PEPMASS=582.3189 145000.0
CHARGE=2+
RTINSECONDS=842.5
175.1190 18420.5
262.1421 42150.0
END IONS`}
        outputExampleLabel="Exported CSV (Peak List)"
        outputExampleCode={`Spectrum ID,Title,MS Level,RT (s),Precursor m/z,Charge,Peak m/z,Intensity
scan=1,BSA_Tryptic_Digest.101.101.2,2,842.5,582.3189,2+,175.1190,18420.50
scan=1,BSA_Tryptic_Digest.101.101.2,2,842.5,582.3189,2+,262.1421,42150.00`}
        specTitle="MGF Fields Parsed"
        specRows={[
          { field: 'TITLE / SCANS', spec: 'Spectrum Title & ID', notes: 'Falls back to sequential scan index when SCANS is omitted.' },
          { field: 'PEPMASS / CHARGE', spec: 'Precursor m/z & Charge', notes: 'Extracts precursor m/z and normalizes charge (e.g. 2+).' },
          { field: 'RTINSECONDS', spec: 'Retention Time (s)', notes: 'Numeric seconds column for sorting.' },
          { field: 'Peak Pairs', spec: 'm/z and Intensity', notes: 'Supports Peak List and TIC/Base Peak Summary modes.' },
        ]}
        useCasesTitle="Common MGF to CSV Use Cases"
        useCases={[
          'Preparing spectral library peak lists for machine learning models in Python.',
          'Auditing precursor charge distributions and retention times in Excel.',
          'Converting GNPS or MassIVE .mgf exports into R-friendly data frames.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your MGF uses tab-separated peak pairs, both spaces and tabs are supported automatically.',
          'Need standard HUPO-PSI XML? Try MGF to mzML.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="proteomics" currentSlug="mgf-to-csv" />
    </>
  );
}
