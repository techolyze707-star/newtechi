import XmlToBinConverterClient from '@/components/converters/XmlToBinConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/xml-to-bin';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'XML to BIN Converter Online (Compile XML to Binary) | Techolyze',
  description:
    'Convert XML files back into raw .bin binary images online. Supports Parameter/Table XML, HexBlocks XML, and Base64 BinaryDocument XML locally in your browser.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'XML to BIN Converter Online (Compile XML to Binary)',
    description:
      'Compile structured Parameter XML, HexBlock XML, or Base64 XML into raw .bin files with Hex+ASCII inspection and CRC-32 verification.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'XML to BIN Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XML to BIN Converter Online | Techolyze',
    description: 'Compile calibration and binary-wrapped XML files back into .bin locally.',
  },
};

const faqs = [
  {
    question: 'What XML schemas can this XML to BIN converter compile?',
    answer:
      'It automatically detects four XML formats: Base64 <BinaryData encoding="base64">, 16-byte <Block offset="0x..."> hex lines, <Parameter offset="0x..." type="..." value="..." /> elements, and <Table offset="0x..."><Values>...</Values></Table> blocks.',
  },
  {
    question: 'How are gaps between sparse XML offsets filled?',
    answer:
      'You can choose either 0x00 (zero-filled) or 0xFF (standard erased Flash/EEPROM padding) for any address offsets not explicitly defined in your XML.',
  },
  {
    question: 'Can I paste XML directly instead of uploading a file?',
    answer:
      'Yes. Switch to the Paste Text tab to paste any XML snippet directly and inspect the compiled binary in the built-in Hex + ASCII viewer before downloading.',
  },
  {
    question: 'Are my XML calibration files uploaded to a server?',
    answer:
      'No. Parsing, byte packing, and binary assembly execute 100% inside your browser memory.',
  },
];

export default function XmlToBinPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="XML to BIN Online Converter"
        appDescription="Compile structured Parameter XML, Table XML, HexBlock XML, or Base64 BinaryDocument XML into a raw .bin file locally in your browser."
        breadcrumbTitle="XML to BIN Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="XML to BIN Converter" />
      <XmlToBinConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert XML to BIN in 4 Steps"
        steps={[
          {
            title: 'Upload or Paste XML',
            body: 'Drop an .xml or .xcal file onto the upload zone, or switch to Paste Text to edit XML parameters directly.',
          },
          {
            title: 'Choose Gap Padding Byte',
            body: 'Select 0x00 for zero-padded binaries or 0xFF when compiling sparse calibration files destined for Flash or EEPROM memory.',
          },
          {
            title: 'Verify Default Endianness',
            body: 'If your XML tags include an endian attribute, the compiler uses it automatically; otherwise it falls back to your chosen byte order.',
          },
          {
            title: 'Inspect Hex Dump & Download',
            body: 'Click Convert to BIN to review the compiled size, address range, CRC-32, and Hex+ASCII dump, then click Download .BIN.',
          },
        ]}
        howItWorksTitle="How the XML to Binary Compiler Works"
        howItWorksParagraphs={[
          'Unlike generic text compressors, this compiler understands memory-mapped binary XML schemas. When you supply <Parameter> or <Table> tags with hex offsets, each value is packed as uint8, uint16, or uint32 in Little-Endian or Big-Endian byte order at its exact target offset.',
          'For Base64 <BinaryData> or <Block> schemas, the original byte stream is decoded directly with zero loss, allowing exact round-trip verification against the source CRC-32.',
        ]}
        exampleTitle="Real XML Input vs. Compiled BIN Output"
        inputExampleLabel="Calibration / Parameter XML Input"
        inputExampleCode={`<BinaryCalibration>
  <Parameter name="Param_1" offset="0x0000" type="uint16" endian="little" value="485" />
  <Parameter name="Param_2" offset="0x0002" type="uint16" endian="little" value="58670" />
</BinaryCalibration>`}
        outputExampleLabel="Compiled Binary Hex Inspector"
        outputExampleCode={`00000000  E5 01 2E E5                                       |....|`}
        specTitle="Supported XML Element Reference"
        specRows={[
          { field: '<BinaryData encoding="base64">', spec: 'Raw Base64 stream', notes: 'Reconstructs exact binary bytes starting at offset 0x0000.' },
          { field: '<Block offset="0x...">', spec: 'Space-separated hex bytes', notes: 'Writes sequential raw bytes starting at the declared hex offset.' },
          { field: '<Parameter offset="0x..." />', spec: 'uint8 / uint16 / uint32', notes: 'Supports decimal or 0x-prefixed hex values and per-tag endianness.' },
          { field: '<Table offset="0x..."><Values>', spec: 'Comma-separated list', notes: 'Packs contiguous arrays of 8, 16, or 32-bit integers sequentially.' },
        ]}
        useCasesTitle="Common XML to BIN Workflows"
        useCases={[
          'Recompiling edited Parameter XML back into a binary image after adjusting values.',
          'Converting Base64-wrapped firmware payloads exported from CI or APIs into flashable .bin files.',
          'Validating hand-crafted calibration XML tables with the built-in Hex+ASCII inspector.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Ensure every <Parameter> and <Table> tag includes a valid hex offset (e.g. offset="0x0100") so bytes land at the intended address.',
          'Always compare the output CRC-32 against your expected checksum before flashing hardware.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="xml-to-bin" />
    </>
  );
}
