import BinToHexConverterClient from '@/components/converters/BinToHexConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/bin-to-hex';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'BIN to Intel HEX Converter Online (I32HEX, 32-bit Offset) | Techolyze',
  description:
    'Convert raw .bin firmware files to Intel HEX (.hex) online for free. Supports custom 32-bit flash base addresses (e.g. 0x08000000), Extended Linear Address records, and local browser processing.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'BIN to Intel HEX Converter Online (32-Bit I32HEX)',
    description:
      'Encode raw STM32, ARM, AVR, PIC, and EEPROM .bin files into standard Intel HEX (.hex) records locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'BIN to Intel HEX Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIN to Intel HEX Converter Online | Techolyze',
    description: 'Convert .bin firmware images to Intel HEX (.hex) with 32-bit base address support.',
  },
};

const faqs = [
  {
    question: 'Does this support STM32 / ARM 32-bit flash base addresses like 0x08000000?',
    answer:
      'Yes. Enter 0x08000000 (or any 32-bit hex offset) in Base Flash Address. The encoder automatically emits Extended Linear Address (record type 04) lines whenever a 64 KB segment boundary is crossed.',
  },
  {
    question: 'Should I choose 16 or 32 bytes per line?',
    answer:
      '16 bytes per line is the most universally compatible Intel HEX setting across bootloaders, MPLAB, STM32CubeProgrammer, and avrdude. 32 bytes per line produces smaller text files for modern programmers.',
  },
  {
    question: 'What does Sparse mode (Skip Long Empty Blocks) do?',
    answer:
      'If your binary contains large erased blocks of 0xFF or 0x00, enabling Sparse mode omits runs longer than your threshold so flashing and file transfer are much faster.',
  },
  {
    question: 'Can I decode an Intel HEX file back to BIN?',
    answer:
      'Yes. Use our Intel HEX to BIN Converter to convert .hex and .ihex files back into raw .bin images with checksum verification.',
  },
];

export default function BinToHexPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="BIN to Intel HEX Converter"
        appDescription="Convert raw .bin firmware images into standard 32-bit Intel HEX (.hex) files with Extended Linear Address records locally in your browser."
        breadcrumbTitle="BIN to Intel HEX Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="BIN to Intel HEX Converter" />
      <BinToHexConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert BIN to Intel HEX"
        steps={[
          {
            title: 'Upload Firmware .BIN',
            body: 'Select or drop your raw .bin image compiled for STM32, ESP32, AVR, PIC, or an external EEPROM chip.',
          },
          {
            title: 'Set Base Flash Address',
            body: 'Keep 0x00000000 for offset-zero binaries or enter your MCU flash origin such as 0x08000000 for STM32.',
          },
          {
            title: 'Choose Line Width & Padding',
            body: 'Pick 16 or 32 bytes per record and choose whether to emit a full image or skip blank 0x00/0xFF regions.',
          },
          {
            title: 'Download Validated .HEX',
            body: 'Click Convert to Intel HEX to inspect the generated records and CRC-32, then download your .hex file.',
          },
        ]}
        howItWorksTitle="Understanding Intel HEX Record Structure"
        howItWorksParagraphs={[
          'A raw .bin file contains only payload bytes with no address metadata—meaning your programmer must be told manually where in flash to write it. Intel HEX solves this by wrapping every 16 or 32 bytes into an ASCII line containing a byte count, 16-bit offset, record type, data payload, and two’s-complement checksum.',
          'When files exceed 64 KB or start above 0xFFFF (such as 0x08000000 on ARM Cortex-M microcontrollers), our encoder emits Type 04 Extended Linear Address records using unsigned 32-bit math and terminates cleanly with :00000001FF.',
        ]}
        exampleTitle="Real BIN vs. Intel HEX Output"
        inputExampleLabel="Raw Firmware BIN (at Base 0x08000000)"
        inputExampleCode={`Offset 0x00: E5 01 2E E5 1F 00 12 34 56 78 9A BC DE F0 11 22`}
        outputExampleLabel="Generated I32HEX Output"
        outputExampleCode={`:020000040800F2
:10000000E5012EE51F00123456789ABCDEF0112201
:00000001FF`}
        specTitle="Intel HEX Record Types Emitted"
        specRows={[
          { field: '00 (Data)', spec: ':LLAAAATTDD...CC', notes: '16-byte or 32-byte binary payload chunk with 16-bit lower address.' },
          { field: '04 (Extended Linear Address)', spec: ':02000004UUUUCC', notes: 'Sets upper 16 bits of 32-bit flash address (supports up to 4 GB address space).' },
          { field: '01 (End Of File)', spec: ':00000001FF', notes: 'Mandatory termination record at the end of every Intel HEX file.' },
          { field: 'Checksum', spec: '(0x100 - (sum & 0xFF)) & 0xFF', notes: 'Two’s-complement byte verification per record.' },
        ]}
        useCasesTitle="Common BIN to Intel HEX Use Cases"
        useCases={[
          'Converting raw GCC objcopy .bin artifacts into .hex for flashing via ST-Link, J-Link, or MPLAB.',
          'Relocating an unaddressed EEPROM binary to a specific flash partition base address.',
          'Preparing firmware updates for bootloaders that require per-line checksum validation.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your programmer complains about overlapping addresses, make sure Base Flash Address matches your linker script origin (e.g. 0x08000000).',
          'For older 8-bit EPROM programmers that reject Type 04 records on files under 64 KB, use Base Address 0x00000000 and verify compatibility.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="bin-to-hex" />
    </>
  );
}
