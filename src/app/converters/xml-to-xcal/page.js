import XmlToXcalConverterClient from '@/components/converters/XmlToXcalConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/xml-to-xcal';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'XML to XCAL Converter Online (Intel HEX & Calibration XML) | Techolyze',
  description:
    'Convert XML calibration files into .xcal format (Intel HEX or Calibration XML) online with zero server uploads. Ideal for Cummins and ECU tuning workflows.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'XML to XCAL Converter Online (Intel HEX & XML .XCAL)',
    description:
      'Compile Parameter, Table, HexBlock, or Base64 XML files into Intel HEX .xcal or Calibration XML .xcal locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'XML to XCAL Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XML to XCAL Converter Online | Techolyze',
    description: 'Convert calibration XML into Intel HEX or XML .xcal files locally.',
  },
};

const faqs = [
  {
    question: 'Should I export Intel HEX .xcal or Calibration XML .xcal?',
    answer:
      'Choose Intel HEX (.xcal) if your flashing or tuning utility expects colon-prefixed Intel HEX records. Choose Calibration XML (.xcal) if your workflow uses <Calibration><Parameter .../></Calibration> tags.',
  },
  {
    question: 'Which XML input tags are supported?',
    answer:
      'It supports <BinaryCalibration> / <Calibration> Parameter tags, <Table><Values> arrays, <Block offset="0x..."> hex rows, and Base64 <BinaryData> payloads.',
  },
  {
    question: 'Does Base Address Offset shift my XML offsets?',
    answer:
      'Yes. Setting a Base Address Offset (e.g. 0x1000) shifts the emitted .xcal record addresses by that offset while keeping your internal byte layout intact.',
  },
  {
    question: 'Can I convert the generated .xcal straight into .bin?',
    answer:
      'Yes. Our XCAL to BIN Converter accepts both Intel HEX .xcal and Calibration XML .xcal files.',
  },
];

export default function XmlToXcalPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="XML to XCAL Converter"
        appDescription="Convert calibration XML files into Intel HEX .xcal or Calibration XML .xcal files locally in your browser."
        breadcrumbTitle="XML to XCAL Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="XML to XCAL Converter" />
      <XmlToXcalConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert XML to XCAL"
        steps={[
          {
            title: 'Upload or Paste XML',
            body: 'Drop your .xml calibration file or paste Parameter/Table/HexBlock XML into the Paste Text tab.',
          },
          {
            title: 'Pick Target .XCAL Format',
            body: 'Choose Intel HEX (.xcal) for traditional record streams or Calibration XML (.xcal) for clean <Calibration> tags.',
          },
          {
            title: 'Adjust Offset & Threshold',
            body: 'Set an optional Base Address Offset and Silence Threshold to control how blank 0x00/0xFF regions are handled.',
          },
          {
            title: 'Download .XCAL',
            body: 'Click Convert to XCAL, review the record count and CRC-32, and click Download .XCAL.',
          },
        ]}
        howItWorksTitle="Compiling Calibration XML into Flash-Ready XCAL"
        howItWorksParagraphs={[
          'Different tuning suites expect different .xcal dialects. This compiler parses your input XML into an exact binary memory map—validating hex offsets, bit widths, and endianness—before serializing either sparse Intel HEX records or canonical <Calibration> XML.',
          'Because sparse filler bytes above your Silence Threshold are skipped cleanly, your output .xcal stays compact and focused strictly on active calibration parameters.',
        ]}
        exampleTitle="Calibration XML vs. Intel HEX .XCAL Output"
        inputExampleLabel="XML Input"
        inputExampleCode={`<BinaryCalibration>
  <Parameter name="Param_1" offset="0x0000" type="uint16" endian="little" value="485" />
  <Parameter name="Param_2" offset="0x0002" type="uint16" endian="little" value="58670" />
</BinaryCalibration>`}
        outputExampleLabel="Intel HEX .XCAL Output"
        outputExampleCode={`:020000040000FA
:04000000E5012EE506
:00000001FF`}
        specTitle="XML to XCAL Output Modes"
        specRows={[
          { field: 'Intel HEX (.xcal)', spec: 'I32HEX records (:LLAAAATT...)', notes: 'Sparse-aware Intel HEX with 32-bit Extended Linear Address support.' },
          { field: 'Calibration XML (.xcal)', spec: '<Calibration><Parameter .../></Calibration>', notes: 'Canonical XML format compatible with our XCAL to BIN compiler.' },
          { field: 'Input Compatibility', spec: 'Params, Tables, Blocks, Base64', notes: 'Works seamlessly with files exported from BIN to XML or XCAL to XML.' },
        ]}
        useCasesTitle="Common XML to XCAL Use Cases"
        useCases={[
          'Converting edited BIN-to-XML parameter files into Intel HEX .xcal for tuning tools.',
          'Packaging Base64 or HexBlock XML calibration snapshots into .xcal format.',
          'Relocating calibration regions to a new Base Address Offset before flashing.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Always verify the output CRC-32 matches your source binary when performing lossless round-trip edits.',
          'If your tuning software rejects Intel HEX .xcal, switch XCAL Output Format to Calibration XML (.xcal) and retry.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="xml-to-xcal" />
    </>
  );
}
