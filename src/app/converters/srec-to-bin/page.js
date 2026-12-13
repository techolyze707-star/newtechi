import SrecToBinConverterClient from '@/components/converters/SrecToBinConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/srec-to-bin';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'SREC to BIN Converter Online (.S19 / .S28 / .S37 / .MOT to .BIN) | Techolyze',
  description:
    'Decode Motorola S-Record (.srec, .s19, .s28, .s37, .mot) files into raw .bin images online. Validates checksums, extracts S0 headers, and inspects bytes locally.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'SREC to BIN Converter Online (.S19 / .MOT to .BIN)',
    description:
      'Convert Motorola S1/S2/S3 S-Record files back into raw .bin firmware images in your browser with zero file uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'SREC to BIN Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SREC to BIN Converter Online | Techolyze',
    description: 'Decode .srec, .s19, .s28, .s37, and .mot files to .bin locally.',
  },
};

const faqs = [
  {
    question: 'Which Motorola S-Record file extensions are supported?',
    answer:
      'All standard extensions work seamlessly: .srec, .s19 (16-bit), .s28 (24-bit), .s37 (32-bit), .mot, and .sre, whether uploaded as a file or pasted as text.',
  },
  {
    question: 'Does the decoder check every S-Record checksum?',
    answer:
      'Yes. Each line’s byte count, address bytes, payload bytes, and trailing checksum byte are summed and verified against 0xFF. Any mismatch is surfaced as a warning.',
  },
  {
    question: 'How does Trim Leading Empty Space affect S2/S3 files?',
    answer:
      'Embedded S2/S3 firmware images often start at flash offsets like 0x00400000 or 0x08000000. Leaving Trim Leading enabled creates a compact .bin starting at the lowest populated address rather than padding megabytes of empty space.',
  },
  {
    question: 'Can I convert the resulting .bin back to SREC or XML?',
    answer:
      'Yes. You can immediately feed the output .bin into our BIN to SREC, BIN to XML, or BIN to XDF tools in this suite.',
  },
];

export default function SrecToBinPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="SREC to BIN (Motorola S-Record) Converter"
        appDescription="Decode Motorola S-Record (.srec, .s19, .s28, .s37, .mot) files into raw .bin images with checksum verification locally in your browser."
        breadcrumbTitle="SREC to BIN Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="SREC to BIN Converter" />
      <SrecToBinConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert SREC / S19 / MOT to BIN"
        steps={[
          {
            title: 'Upload or Paste S-Record',
            body: 'Drop any .srec, .s19, .s28, .s37, or .mot file, or paste S-Record text directly in the Paste Text tab.',
          },
          {
            title: 'Configure Gap Fill Byte',
            body: 'Choose 0xFF (standard erased Flash) or 0x00 for any unprogrammed gaps between non-contiguous S-Record segments.',
          },
          {
            title: 'Set Address Alignment',
            body: 'Keep Trim Leading Empty Space enabled for high flash offsets, or choose Absolute Offset to pad from 0x00000000.',
          },
          {
            title: 'Inspect & Download .BIN',
            body: 'Review decoded size, S0 header, address span, CRC-32, and the Hex+ASCII preview, then click Download .BIN.',
          },
        ]}
        howItWorksTitle="How Motorola S-Records Are Compiled Back to Binary"
        howItWorksParagraphs={[
          'During decoding, the parser reads S0 metadata headers, extracts big-endian 16-bit (S1), 24-bit (S2), or 32-bit (S3) target addresses, and validates every line’s one’s-complement checksum.',
          'Each record payload is mapped into a contiguous Uint8Array buffer with configurable 0xFF or 0x00 gap filling—giving you a clean raw .bin ready for hex editors, disassemblers, or ECU tuning software.',
        ]}
        exampleTitle="Real S-Record Input vs. Decoded BIN"
        inputExampleLabel="Motorola S-Record Input"
        inputExampleCode={`S00D000053414D504C455F4543551D
S1131000E5012EE51F00123456789ABCDEF01122EE
S9031000EC`}
        outputExampleLabel="Decoded BIN Hex Inspector"
        outputExampleCode={`00001000  E5 01 2E E5 1F 00 12 34  56 78 9A BC DE F0 11 22  |.......4Vx....."|`}
        specTitle="S-Record Decoder Specifications"
        specRows={[
          { field: 'Supported Records', spec: 'S0, S1, S2, S3, S7, S8, S9', notes: 'Handles mixed or standard 16/24/32-bit Motorola S-Records.' },
          { field: 'Checksum Check', spec: '(count + addr + data + csum) & 0xFF === 0xFF', notes: 'Per-line validation reported in the UI.' },
          { field: 'Gap Filling', spec: '0xFF or 0x00', notes: 'User-selectable padding for sparse memory maps.' },
          { field: 'Max Span', spec: '64 MB', notes: 'Safe memory guard against malformed multi-gigabyte offsets.' },
        ]}
        useCasesTitle="Common SREC to BIN Use Cases"
        useCases={[
          'Extracting raw ECU calibration binaries from .s19 or .mot factory updates.',
          'Inspecting microcontroller firmware payloads in a Hex+ASCII viewer without installing desktop tools.',
          'Converting S-Record distributions into .bin before generating TunerPro .xdf or .xcal files.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If decoding fails on a 32-bit S3 file due to the 64 MB span limit, make sure Trim Leading Empty Space is selected.',
          'Always inspect any Checksum Warning line numbers before flashing extracted binaries to hardware.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="srec-to-bin" />
    </>
  );
}
