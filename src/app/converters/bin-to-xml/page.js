import BinToXmlConverterClient from '@/components/converters/BinToXmlConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/bin-to-xml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'BIN to XML Converter Online (Free, Secure, Client-Side) | Techolyze',
  description:
    'Convert BIN files to XML online instantly with zero server uploads. Supports Structured Parameters, lossless HexBlocks XML, and Base64 BinaryDocument XML.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'BIN to XML Converter Online (Free & Zero-Upload)',
    description:
      'Extract raw .bin binary files into Structured Parameter XML, HexBlocks XML, or Base64 XML locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'BIN to XML Converter Online' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIN to XML Converter Online | Techolyze',
    description: 'Convert .bin binary files to structured or lossless XML in your browser.',
  },
};

const faqs = [
  {
    question: 'How do I convert a BIN file to XML without uploading it?',
    answer:
      'Drop your .bin file into the converter above and click Convert to XML. All byte parsing, endianness decoding, and CRC-32 calculation run locally in your browser via JavaScript—nothing is uploaded to a server.',
  },
  {
    question: 'Which XML output mode should I choose?',
    answer:
      'Choose Structured Parameters when inspecting ECU calibrations or 8/16/32-bit values with memory offsets. Choose Hex Blocks for a human-readable 16-byte-per-line lossless dump, or Base64 BinaryDocument for compact exact round-trip storage.',
  },
  {
    question: 'Does this support both Little-Endian and Big-Endian binaries?',
    answer:
      'Yes. In Structured Parameters mode, you can toggle between Little-Endian (x86, ARM, Cummins) and Big-Endian (Motorola/PowerPC) and pick uint8, uint16, or uint32 word widths.',
  },
  {
    question: 'Can I convert the generated XML back into a BIN file?',
    answer:
      'Yes. Use our companion XML to BIN Converter to recompile Structured Parameter, HexBlock, or Base64 XML files back into an exact binary .bin image.',
  },
];

export default function BinToXmlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="BIN to XML Online Converter"
        appDescription="Convert raw .bin binary files into Structured Parameter XML, HexBlocks XML, or Base64 BinaryDocument XML locally in your browser."
        breadcrumbTitle="BIN to XML Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="BIN to XML Converter" />
      <BinToXmlConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert BIN to XML in 4 Steps"
        steps={[
          {
            title: 'Load Your .BIN File',
            body: 'Drag and drop any .bin image (ECU dump, EEPROM backup, or firmware file) or click Load Sample to test immediately.',
          },
          {
            title: 'Select XML Output Structure',
            body: 'Pick Structured Parameters for typed uint8/uint16/uint32 tags, Hex Blocks for 16-byte rows, or Base64 for compact lossless wrapping.',
          },
          {
            title: 'Set Endianness & Offsets',
            body: 'Specify Little-Endian or Big-Endian byte order, optional base hex address, and silence threshold to skip blank 0x00/0xFF padding.',
          },
          {
            title: 'Convert, Inspect & Download',
            body: 'Click Convert to XML to preview the generated XML and CRC-32 checksum, then copy to clipboard or download your .xml file.',
          },
        ]}
        howItWorksTitle="Three Ways to Represent Binary Data in XML"
        howItWorksParagraphs={[
          'Raw .bin files store contiguous machine bytes without field names or metadata, making them difficult to diff, audit, or edit in standard text tools. Converting a binary image into XML exposes memory offsets, word values, and checksums in a structured schema.',
          'Structured Parameters mode scans your binary for active data regions (skipping long 0x00 or 0xFF filler blocks above your Silence Threshold, while preserving any Known Map Ranges) and emits typed <Parameter> elements inside <Region> blocks. Hex Blocks and Base64 modes preserve every byte verbatim for exact lossless round-tripping.',
        ]}
        exampleTitle="Real Input vs. XML Output Example"
        inputExampleLabel="Raw BIN Bytes (Hex Dump)"
        inputExampleCode={`00000000  E5 01 2E E5 1F 00 12 34  56 78 9A BC DE F0 11 22`}
        outputExampleLabel="Generated Structured XML"
        outputExampleCode={`<?xml version="1.0" encoding="UTF-8"?>
<BinaryCalibration version="1.0" bytes="16" baseAddress="0x0000" endianness="little">
  <Region id="Region_1" start="0x0000" end="0x000F" bytes="16">
    <Parameter name="Param_1" offset="0x0000" type="uint16" endian="little" value="485" hex="0x01E5" />
    <Parameter name="Param_2" offset="0x0002" type="uint16" endian="little" value="58670" hex="0xE52E" />
  </Region>
</BinaryCalibration>`}
        specTitle="BIN to XML Mode Comparison"
        specRows={[
          { field: 'Structured Parameters', spec: '<Region> + <Parameter>', notes: 'Best for inspecting calibration maps, 8/16/32-bit integers, and diffing active offsets.' },
          { field: 'Hex Blocks', spec: '<Block offset="0x...">', notes: '16-byte lossless hex rows; ideal for human inspection with zero omitted bytes.' },
          { field: 'Base64 Document', spec: '<BinaryData encoding="base64">', notes: 'Smallest XML footprint with 100% bit-exact XML-to-BIN reconstruction.' },
          { field: 'Integrity Check', spec: 'IEEE 802.3 CRC-32', notes: 'Embedded on root XML element so downstream tools can verify payload integrity.' },
        ]}
        useCasesTitle="Common BIN to XML Use Cases"
        useCases={[
          'Inspecting automotive ECU and EEPROM dumps in VS Code or XML diff tools.',
          'Comparing two firmware builds by exporting Structured Parameter XML and running a text diff.',
          'Archiving small embedded calibration blobs inside XML-based configuration pipelines.',
          'Preparing structured calibration XML before converting to .xcal or back to .bin.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If Structured mode skips a region containing valid 0x00/0xFF values, add its range (e.g. 0x1000-0x10FF) to Known Map Ranges or switch to Hex Blocks.',
          'If parameter values look scrambled, switch Byte Order between Little-Endian and Big-Endian to match your target MCU architecture.',
          'Large multi-megabyte binaries truncate the on-screen preview at 12,000 characters for speed; Download .XML always writes the full file.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="bin-to-xml" />
    </>
  );
}
