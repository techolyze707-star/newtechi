import HexToBinConverterClient from '@/components/converters/HexToBinConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/hex-to-bin';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Intel HEX to BIN Converter Online (.HEX / .IHEX to .BIN) | Techolyze',
  description:
    'Convert Intel HEX (.hex, .ihex, .mcs) files to raw .bin binaries online. Validates line checksums, handles 32-bit Extended Linear Addressing, and trims leading flash padding.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Intel HEX to BIN Converter Online (.HEX to .BIN)',
    description:
      'Decode Intel HEX firmware files into raw .bin images with checksum warnings, 0xFF/0x00 gap filling, and live Hex+ASCII inspection.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Intel HEX to BIN Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intel HEX to BIN Converter Online | Techolyze',
    description: 'Decode .hex and .ihex files into raw .bin images locally in your browser.',
  },
};

const faqs = [
  {
    question: 'Why should I enable "Trim Leading Empty Space"?',
    answer:
      'Microcontroller .hex files often start at a high flash base address such as 0x08000000 (128 MB). Trimming leading empty space starts the .bin file at the lowest defined byte instead of padding 128 MB of empty bytes from 0x00000000.',
  },
  {
    question: 'What happens if my HEX file has gaps between memory regions?',
    answer:
      'Any unmapped gaps between the lowest and highest data record are filled with your chosen Gap Fill Byte—0xFF (default for erased Flash/EEPROM) or 0x00.',
  },
  {
    question: 'Does this verify Intel HEX line checksums?',
    answer:
      'Yes. Every record line checksum is validated during decoding, and any corrupted or hand-edited line with a mismatched checksum is flagged immediately in the warnings panel.',
  },
  {
    question: 'Which Intel HEX record types are supported?',
    answer:
      'The decoder supports Data (00), EOF (01), Extended Segment Address (02), Start Segment Address (03), Extended Linear Address (04), and Start Linear Address (05).',
  },
];

export default function HexToBinPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Intel HEX to BIN Converter"
        appDescription="Decode Intel HEX (.hex, .ihex, .mcs) files into raw .bin binary images with checksum verification and flash offset trimming."
        breadcrumbTitle="Intel HEX to BIN Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="Intel HEX to BIN Converter" />
      <HexToBinConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert Intel HEX to BIN"
        steps={[
          {
            title: 'Upload or Paste Intel HEX',
            body: 'Drop a .hex, .ihex, .mcs, or HEX-formatted .xcal file, or paste Intel HEX lines into the Paste Text tab.',
          },
          {
            title: 'Choose Gap Fill Byte',
            body: 'Select 0xFF to match erased NOR/EEPROM flash memory or 0x00 for zero-filled sparse gaps.',
          },
          {
            title: 'Select Address Alignment',
            body: 'Keep "Trim Leading Empty Space" enabled for high flash offsets like 0x08000000, or switch to Absolute for 0x0000-based images.',
          },
          {
            title: 'Inspect & Download .BIN',
            body: 'Verify checksum status, address span, CRC-32, and the Hex+ASCII preview, then click Download .BIN.',
          },
        ]}
        howItWorksTitle="How Intel HEX Decoding Handles 32-Bit Flash Offsets"
        howItWorksParagraphs={[
          'Intel HEX files frequently contain non-contiguous memory blocks—for example, a bootloader vector table at 0x08000000 followed by application firmware at 0x08004000, or configuration bytes at 0x08010000. Our decoder tracks Type 02 (Extended Segment) and Type 04 (Extended Linear) address prefixes to compute the exact 32-bit physical address of every data byte.',
          'Once all records are parsed and checksum-verified, bytes are placed into a contiguous Uint8Array buffer padded with 0xFF or 0x00 across any unprogrammed gaps.',
        ]}
        exampleTitle="Real Intel HEX vs. Decoded BIN"
        inputExampleLabel="Intel HEX Input"
        inputExampleCode={`:020000040800F2
:10000000E5012EE51F00123456789ABCDEF0112201
:00000001FF`}
        outputExampleLabel="Decoded BIN Hex Inspector"
        outputExampleCode={`08000000  E5 01 2E E5 1F 00 12 34  56 78 9A BC DE F0 11 22  |.......4Vx....."|`}
        specTitle="Intel HEX Decoder Capabilities"
        specRows={[
          { field: 'Supported Extensions', spec: '.hex, .ihex, .mcs, .xcal', notes: 'Any standard ASCII Intel HEX variant (I8HEX / I16HEX / I32HEX).' },
          { field: 'Record Types', spec: '00, 01, 02, 03, 04, 05', notes: 'Full support for segmented 20-bit and linear 32-bit addressing.' },
          { field: 'Max Decoded Span', spec: 'Up to 64 MB', notes: 'Protected against accidental multi-gigabyte allocations on high flash offsets.' },
          { field: 'Validation', spec: 'Per-line checksum + CRC-32', notes: 'Flags bad line checksums while reporting output CRC-32.' },
        ]}
        useCasesTitle="Common Intel HEX to BIN Use Cases"
        useCases={[
          'Extracting raw binary firmware from vendor .hex releases for disassembly in Ghidra or IDA.',
          'Converting Arduino/AVR or STM32 .hex builds into raw .bin files for OTA updaters.',
          'Validating Intel HEX line checksums and inspecting exact memory bounds.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If you see a "64 MB browser limit" message, enable "Trim Leading Empty Space" so high flash bases (e.g. 0x08000000) do not pad empty megabytes from 0x00000000.',
          'If your file has checksum warnings, check whether it was manually edited without updating the last two hex characters of the modified line.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="hex-to-bin" />
    </>
  );
}
