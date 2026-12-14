import ProteomicsConverterClient from '@/components/converters/ProteomicsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/mzml-to-mgf';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'mzML to MGF Converter Online Free (Mass Spectrometry Tool) | Techolyze',
  description:
    'Convert HUPO-PSI .mzML files (32/64-bit float, uncompressed or zlib) into Mascot Generic Format (.mgf) locally in your browser. Zero uploads for clinical data privacy.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'mzML to MGF Converter Online Free — Mass Spectrometry',
    description:
      'Extract MS/MS spectra, precursor m/z, charge, retention time, and peak lists from .mzML into .mgf inside your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'mzML to MGF Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mzML to MGF Converter Free | Techolyze',
    description: 'Convert mzML spectra to Mascot Generic Format (.mgf) locally.',
  },
};

const faqs = [
  {
    question: 'Does this mzML to MGF converter decode zlib-compressed Base64 binary arrays?',
    answer:
      'Yes. Both uncompressed (MS:1000576) and zlib-compressed (MS:1000574) 32-bit and 64-bit IEEE 754 float arrays are decoded natively in your browser via DecompressionStream.',
  },
  {
    question: 'Should I filter to MS2 Only when converting mzML to MGF?',
    answer:
      'Yes—Mascot, MS-GF+, and OMSSA search engines expect MS/MS (MS level 2) fragment spectra in .mgf files. Use the MS Level Filter dropdown to export MS2 spectra only if your mzML also contains MS1 survey scans.',
  },
  {
    question: 'Can I filter out low-intensity noise peaks or keep only the Top-N peaks?',
    answer:
      'Yes. Set Min Peak Intensity or Top-N Peaks / Scan (e.g., 100 or 200) to reduce file size and improve peptide search speed.',
  },
  {
    question: 'Is my clinical or proprietary LC-MS/MS data uploaded?',
    answer:
      'Never. All XML parsing and binary decoding run 100% locally inside your browser memory.',
  },
];

export default function MzmlToMgfPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="mzML to MGF Converter"
        appDescription="Convert HUPO-PSI .mzML mass spectrometry files (32/64-bit, zlib) into Mascot Generic Format (.mgf) locally in your browser."
        breadcrumbTitle="mzML to MGF Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="mzML to MGF Converter" />
      <ProteomicsConverterClient mode="mzml-to-mgf" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert mzML to MGF"
        steps={[
          { title: 'Upload .mzML File', body: 'Drop your .mzML file exported from ProteoWizard, Thermo, Bruker, or MassLynx.' },
          { title: 'Filter MS Level & Noise', body: 'Select MS2 Only for peptide database searching and optionally set Minimum Peak Intensity or Top-N Peaks.' },
          { title: 'Decode Binary Arrays', body: 'The tool inflates zlib streams (if compressed), decodes 32/64-bit float arrays, and extracts precursor m/z + charge.' },
          { title: 'Download .MGF', body: 'Save your clean Mascot Generic Format (.mgf) file for Mascot, SearchGUI, MSFragger, or Sirius.' },
        ]}
        howItWorksTitle="Decoding HUPO-PSI mzML Binary Arrays in the Browser"
        howItWorksParagraphs={[
          'Modern mzML files store m/z and intensity vectors inside Base64-encoded IEEE 754 floating-point binary arrays (often compressed with zlib) tagged using HUPO-PSI controlled vocabulary accessions (MS:1000514, MS:1000515, MS:1000523, MS:1000574).',
          'Our client-side engine reads each <spectrum>, inflates zlib buffers via browser-native DecompressionStream, reconstructs little-endian float pairs, converts minute retention times (UO:0000031) to RTINSECONDS, and writes standard BEGIN IONS / END IONS blocks.',
        ]}
        exampleTitle="mzML Input vs. MGF Output"
        inputExampleLabel="Input mzML (<spectrum>)"
        inputExampleCode={`<spectrum index="0" id="scan=101">
  <cvParam accession="MS:1000511" value="2"/>
  <cvParam accession="MS:1000796" value="BSA_Tryptic_Digest.101.101.2"/>
  <binaryDataArray>...</binaryDataArray>
</spectrum>`}
        outputExampleLabel="Generated .MGF Output"
        outputExampleCode={`BEGIN IONS
TITLE=BSA_Tryptic_Digest.101.101.2
PEPMASS=582.3189
CHARGE=2+
RTINSECONDS=842.5
175.1190 18420.50
262.1421 42150.00
END IONS`}
        specTitle="Supported mzML CV Accessions"
        specRows={[
          { field: 'MS:1000521 / MS:1000523', spec: '32-bit & 64-bit IEEE float', notes: 'Decoded via little-endian DataView.' },
          { field: 'MS:1000574 / MS:1000576', spec: 'zlib & uncompressed', notes: 'Native browser DecompressionStream inflation.' },
          { field: 'MS:1000744 / MS:1000041', spec: 'Precursor m/z & Charge', notes: 'Emits PEPMASS and CHARGE lines.' },
          { field: 'MS:1000016', spec: 'Scan Start Time', notes: 'Normalizes seconds and minutes (UO:0000031) to RTINSECONDS.' },
        ]}
        useCasesTitle="Common mzML to MGF Use Cases"
        useCases={[
          'Preparing MS/MS peak lists from Orbitrap or Q-TOF mzML files for Mascot, X!Tandem, or GNPS molecular networking.',
          'Filtering out low-abundance noise peaks or MS1 scans before downstream search.',
          'Inspecting binary mzML spectra as human-readable text without installing Python or ProteoWizard.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Need to go back from MGF to mzML? Use our MGF to mzML Converter.',
          'Starting from a vendor AB Sciex .wiff file? Read our free ProteoWizard WIFF to mzML Guide.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="proteomics" currentSlug="mzml-to-mgf" />
    </>
  );
}
