import ProteomicsConverterClient from '@/components/converters/ProteomicsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/mzml-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'mzML to CSV Converter Online Free (Export LC-MS Peaks to Excel/R) | Techolyze',
  description:
    'Convert .mzML mass spectrometry files into clean CSV peak lists or spectrum TIC summaries locally in your browser. Zero uploads for research & clinical data.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'mzML to CSV Converter Online Free — Export LC-MS Peaks',
    description:
      'Extract m/z, intensity, retention time, precursor m/z, and TIC from .mzML files directly into CSV for Excel, R, and Python.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'mzML to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mzML to CSV Converter Free | Techolyze',
    description: 'Export mzML peak lists and TIC summaries to CSV locally.',
  },
};

const faqs = [
  {
    question: 'What is the difference between Full Peak List and Spectrum Summary CSV modes?',
    answer:
      'Full Peak List exports one row per fragment/ion peak (Spectrum ID, RT, Precursor m/z, Peak m/z, Intensity). Spectrum Summary exports one row per scan with Peak Count, Base Peak m/z, Base Peak Intensity, and Total Ion Current (TIC).',
  },
  {
    question: 'Does this support zlib-compressed 32-bit and 64-bit mzML files?',
    answer:
      'Yes. Both uncompressed and zlib-compressed Base64 binary arrays in 32-bit or 64-bit float precision are decoded locally.',
  },
  {
    question: 'Can I limit the number of peaks exported per spectrum?',
    answer:
      'Yes. Set Min Peak Intensity or Top-N Peaks / Scan (e.g. 50) to keep CSV exports compact and easy to open in Microsoft Excel.',
  },
  {
    question: 'Is my LC-MS/MS dataset uploaded anywhere?',
    answer:
      'No. All decoding happens inside your browser memory.',
  },
];

export default function MzmlToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="mzML to CSV Converter"
        appDescription="Convert .mzML mass spectrometry files into CSV peak lists or TIC spectrum summaries locally in your browser."
        breadcrumbTitle="mzML to CSV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="mzML to CSV Converter" />
      <ProteomicsConverterClient mode="mzml-to-csv" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert mzML to CSV"
        steps={[
          { title: 'Upload .mzML File', body: 'Drop your .mzML file into the browser or click Load Sample.' },
          { title: 'Choose Peak List or Summary Mode', body: 'Select Full Peak List (every m/z-intensity pair) or Spectrum Summary (TIC & Base Peak per scan).' },
          { title: 'Filter Noise & MS Level', body: 'Filter by MS1/MS2, Minimum Intensity, or Top-N Peaks per scan.' },
          { title: 'Download .CSV or .TSV', body: 'Save your CSV for R (ggplot2/tidyverse), Python (pandas), MATLAB, or Excel.' },
        ]}
        howItWorksTitle="Turning Binary mzML Spectra into Tabular Data"
        howItWorksParagraphs={[
          'Researchers frequently want to plot a single spectrum in Excel, compute TIC curves in R, or inspect base peak m/z values in Python without writing custom pyOpenMS or mzR scripts.',
          'Our converter decodes the Base64 float arrays inside each <spectrum> locally in browser memory and flattens them into tidy relational CSV rows with scan metadata.',
        ]}
        exampleTitle="mzML Spectrum vs. Peak List CSV"
        inputExampleLabel="Input mzML"
        inputExampleCode={`<spectrum id="scan=101"> (RT 842.5s, Precursor 582.3189, 5 peaks)`}
        outputExampleLabel="Exported CSV (Peak List)"
        outputExampleCode={`Spectrum ID,Title,MS Level,RT (s),Precursor m/z,Charge,Peak m/z,Intensity
scan=101,BSA_Tryptic_Digest.101.101.2,2,842.5,582.3189,2+,175.1190,18420.50
scan=101,BSA_Tryptic_Digest.101.101.2,2,842.5,582.3189,2+,262.1421,42150.00`}
        specTitle="CSV Export Columns"
        specRows={[
          { field: 'Full Peak List', spec: 'Spectrum ID, Title, MS Level, RT, Precursor, m/z, Intensity', notes: 'Tidy long format ideal for R/pandas plotting.' },
          { field: 'Spectrum Summary', spec: 'Peak Count, Base Peak m/z, Base Peak Int, TIC', notes: 'One row per scan for chromatogram/QC analysis.' },
          { field: 'Precision', spec: '32/64-bit float + zlib', notes: 'Decodes standard HUPO-PSI binaryDataArray elements.' },
          { field: 'Privacy', spec: 'Zero Uploads', notes: 'Safe for clinical & proprietary proteomics.' },
        ]}
        useCasesTitle="Common mzML to CSV Use Cases"
        useCases={[
          'Plotting MS/MS fragment spectra or TIC chromatograms in Excel, Prism, or Origin.',
          'Running quick exploratory data analysis in Python pandas or R without XML libraries.',
          'Extracting precursor m/z and retention time tables for QA/QC reports.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your mzML file has thousands of scans and exceeds Excel’s 1,048,576 row limit in Full Peak List mode, set Top-N Peaks / Scan (e.g., 50) or switch to Spectrum Summary mode.',
          'Working with .mgf instead? Use MGF to CSV.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="proteomics" currentSlug="mzml-to-csv" />
    </>
  );
}
