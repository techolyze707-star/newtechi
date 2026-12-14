import ProteomicsConverterClient from '@/components/converters/ProteomicsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/mzxml-to-mgf';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'mzXML to MGF Converter Online Free (Legacy MS XML to MGF) | Techolyze',
  description:
    'Convert legacy Sashimi .mzXML files (big-endian interleaved 32/64-bit peaks, uncompressed or zlib) into Mascot Generic Format (.mgf) locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'mzXML to MGF Converter Online Free',
    description:
      'Decode nested mzXML <scan> elements and big-endian <peaks> arrays into .mgf MS/MS files locally. Zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'mzXML to MGF Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mzXML to MGF Converter Free | Techolyze',
    description: 'Convert legacy .mzXML scans into Mascot Generic Format (.mgf) locally.',
  },
};

const faqs = [
  {
    question: 'How does mzXML differ from mzML when decoding peak arrays?',
    answer:
      'mzXML stores m/z and intensity pairs interleaved inside a single big-endian ("network" byte order) <peaks> element, whereas mzML stores separate little-endian arrays. Our decoder handles big-endian 32-bit and 64-bit interleaved <peaks> (both uncompressed and zlib) automatically.',
  },
  {
    question: 'Does it extract nested MS2 <scan> elements inside MS1 scans?',
    answer:
      'Yes. In hierarchical mzXML files, MS2 scans are nested inside parent MS1 <scan> tags. Our parser traverses nested scans recursively.',
  },
  {
    question: 'Should I set MS Level Filter to MS2 Only?',
    answer:
      'Yes, if your mzXML file contains both MS1 and MS2 scans and you are submitting the .mgf file to Mascot or another peptide fragment search engine.',
  },
  {
    question: 'Is my mass spectrometry file kept private?',
    answer:
      'Yes. All XML and binary decoding execute strictly inside your browser.',
  },
];

export default function MzxmlToMgfPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="mzXML to MGF Converter"
        appDescription="Convert legacy .mzXML files (big-endian interleaved 32/64-bit peaks, zlib) into Mascot Generic Format (.mgf) locally."
        breadcrumbTitle="mzXML to MGF Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="mzXML to MGF Converter" />
      <ProteomicsConverterClient mode="mzxml-to-mgf" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert mzXML to MGF"
        steps={[
          { title: 'Upload .mzXML File', body: 'Drop your .mzXML file into the browser or click Load Sample.' },
          { title: 'Filter MS2 Scans & Noise', body: 'Pick MS2 Only if your file mixes MS1 and MS2 scans, and set optional intensity or Top-N thresholds.' },
          { title: 'Decode Interleaved <peaks>', body: 'Big-endian network float arrays and ISO 8601 retentionTime values are decoded automatically.' },
          { title: 'Download .MGF', body: 'Save the Mascot Generic Format (.mgf) output for database search or spectral library matching.' },
        ]}
        howItWorksTitle="Decoding Legacy Sashimi mzXML Scans"
        howItWorksParagraphs={[
          'Before HUPO-PSI standardized mzML, tools like ReAdW, massWolf, and early ProteoWizard releases produced .mzXML files with nested <scan> elements and big-endian interleaved Base64 <peaks> payloads.',
          'Our converter walks nested <scan> trees, inflates zlib <peaks> when compressionType="zlib" is present, unpacks network-order 32-bit or 64-bit floats, and outputs clean Mascot .mgf blocks locally.',
        ]}
        exampleTitle="mzXML Input vs. MGF Output"
        inputExampleLabel="Input mzXML (<scan>)"
        inputExampleCode={`<scan num="101" msLevel="2" retentionTime="PT842.5S">
  <precursorMz precursorIntensity="145000.0" precursorCharge="2">582.3189</precursorMz>
  <peaks precision="32" byteOrder="network" pairOrder="m/z-int">...</peaks>
</scan>`}
        outputExampleLabel="Generated .MGF Output"
        outputExampleCode={`BEGIN IONS
TITLE=Scan 101 (MS2)
PEPMASS=582.3189 145000
CHARGE=2+
RTINSECONDS=842.5
175.1190 18420.50
END IONS`}
        specTitle="Supported mzXML Attributes"
        specRows={[
          { field: 'precision', spec: '32-bit & 64-bit float', notes: 'Handles both single and double precision.' },
          { field: 'byteOrder', spec: 'network (big-endian) & little', notes: 'Defaults to network byte order per mzXML spec.' },
          { field: 'compressionType', spec: 'none & zlib', notes: 'Inflates compressed peak buffers in browser.' },
          { field: 'retentionTime', spec: 'ISO 8601 (PT...S)', notes: 'Converted cleanly to RTINSECONDS.' },
        ]}
        useCasesTitle="Common mzXML to MGF Use Cases"
        useCases={[
          'Re-analyzing archived proteomics datasets stored in legacy .mzXML format.',
          'Converting ReAdW / older XCMS mzXML files for Mascot, MS-GF+, or GNPS.',
          'Extracting clean MS2 peak lists without installing Windows-only legacy utilities.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Want to upgrade the extracted .mgf into modern HUPO-PSI mzML? Run the downloaded .mgf through our MGF to mzML Converter.',
          'Starting from AB Sciex .wiff files? Follow our free ProteoWizard WIFF to mzML Guide.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="proteomics" currentSlug="mzxml-to-mgf" />
    </>
  );
}
