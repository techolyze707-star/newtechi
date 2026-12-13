import XcalToXmlConverterClient from '@/components/converters/XcalToXmlConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/xcal-to-xml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'XCAL to XML Converter Online (Convert Cummins XCAL to XML) | Techolyze',
  description:
    'Convert .xcal calibration files (Intel HEX or legacy XML) into clean, structured XML online. Inspect parameters, memory regions, and CRC-32 locally in your browser.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'XCAL to XML Converter Online (Cummins Calibration Utility)',
    description:
      'Normalize Intel HEX or legacy .xcal files into clean Structured Parameter XML, HexBlocks XML, or Base64 XML without uploading files.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'XCAL to XML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XCAL to XML Converter Online | Techolyze',
    description: 'Convert .xcal tuning files into clean, structured XML locally in your browser.',
  },
};

const faqs = [
  {
    question: 'Does this support both Intel HEX .xcal and XML .xcal input files?',
    answer:
      'Yes. The converter automatically detects whether your .xcal file contains Intel HEX records (lines starting with :) or XML tags, compiles the underlying memory map, and formats clean XML output.',
  },
  {
    question: 'Why convert an Intel HEX .xcal file to XML?',
    answer:
      'Intel HEX .xcal files are raw hex strings that are hard to read or diff. Converting to Structured XML groups active regions, decodes 8/16/32-bit values, and lets you inspect or compare parameters easily.',
  },
  {
    question: 'Can I convert the edited XML back to .xcal?',
    answer:
      'Yes. Use our companion XML to XCAL Converter to compile your XML back into Intel HEX .xcal or Calibration XML .xcal.',
  },
  {
    question: 'Is my Cummins or proprietary .xcal calibration uploaded?',
    answer:
      'Never. Everything runs 100% client-side in your browser so proprietary tuning files stay on your machine.',
  },
];

export default function XcalToXmlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="XCAL to XML Converter"
        appDescription="Convert Intel HEX or XML .xcal tuning calibration files into clean, structured XML locally in your browser."
        breadcrumbTitle="XCAL to XML Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="XCAL to XML Converter" />
      <XcalToXmlConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert XCAL to XML"
        steps={[
          {
            title: 'Upload or Paste .XCAL',
            body: 'Drop an .xcal file (either Intel HEX or XML variant) into the workspace, or paste its contents in Paste Text.',
          },
          {
            title: 'Choose XML Output Style',
            body: 'Pick Structured Regions & Parameters for readable values, Hex Blocks for 16-byte rows, or Base64 for compact archiving.',
          },
          {
            title: 'Set Word Size & Endianness',
            body: 'Select uint8, uint16, or uint32 and Little/Big-Endian byte order to decode parameter values accurately.',
          },
          {
            title: 'Download Clean .XML',
            body: 'Click Convert to XML to preview regions, item count, and CRC-32, then copy or download your .xml file.',
          },
        ]}
        howItWorksTitle="Bridging Intel HEX XCAL and Structured XML"
        howItWorksParagraphs={[
          'XCAL calibration files appear in the wild in two very different encodings: Intel HEX record streams and XML parameter documents. This tool normalizes both into a single verified binary image in memory first, then serializes clean, well-formed XML.',
          'Because it passes through a binary verification stage, you also get an exact IEEE 802.3 CRC-32 checksum and clean <Region> grouping that eliminates long 0x00/0xFF filler blocks.',
        ]}
        exampleTitle="Intel HEX XCAL vs. Clean Structured XML"
        inputExampleLabel="Intel HEX .XCAL Input"
        inputExampleCode={`:020000040000FA
:10000000E5012EE51F00123456789ABCDEF0112201
:00000001FF`}
        outputExampleLabel="Structured XML Output"
        outputExampleCode={`<?xml version="1.0" encoding="UTF-8"?>
<BinaryCalibration version="1.0" bytes="16" baseAddress="0x0000" endianness="little">
  <Region id="Region_1" start="0x0000" end="0x000F" bytes="16">
    <Parameter name="Param_1" offset="0x0000" type="uint16" endian="little" value="485" hex="0x01E5" />
    <Parameter name="Param_2" offset="0x0002" type="uint16" endian="little" value="58670" hex="0xE52E" />
  </Region>
</BinaryCalibration>`}
        specTitle="XCAL to XML Conversion Matrix"
        specRows={[
          { field: 'Input Auto-Detection', spec: 'Intel HEX or XML .xcal', notes: 'Automatically detects leading ":" records vs "<" XML tags.' },
          { field: 'Structured XML', spec: '<Region> + <Parameter>', notes: 'Decodes typed uint8/uint16/uint32 integers with hex offsets.' },
          { field: 'Lossless Modes', spec: 'HexBlocks & Base64', notes: 'Zero skipped filler bytes for bit-exact archival.' },
          { field: 'Companion Tools', spec: 'XML to XCAL / XCAL to BIN', notes: 'Full bidirectional workflow across XCAL, XML, and BIN.' },
        ]}
        useCasesTitle="Common XCAL to XML Use Cases"
        useCases={[
          'Converting cryptic Intel HEX .xcal files into human-readable XML for side-by-side diffing.',
          'Auditing Cummins CM2150/CM2250/CM2450 calibration exports in an XML editor.',
          'Normalizing mixed legacy XML .xcal files into a consistent schema with CRC-32 verification.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your .xcal file uses Intel HEX with high memory offsets, the converter automatically trims leading empty offsets so the XML starts at your first populated region.',
          'Remember to verify byte order (Little-Endian vs Big-Endian) when interpreting 16-bit and 32-bit parameter values.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="xcal-to-xml" />
    </>
  );
}
