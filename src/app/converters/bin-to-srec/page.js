import BinToSrecConverterClient from '@/components/converters/BinToSrecConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/bin-to-srec';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'BIN to SREC Converter Online (.BIN to .S19 / .S28 / .S37) | Techolyze',
  description:
    'Convert raw .bin files to Motorola S-Record (.srec, .s19, .s28, .s37, .mot) online. Automatically selects S1/S2/S3 addressing with S0 headers and exact checksums.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'BIN to SREC Converter Online (Motorola S-Record)',
    description:
      'Encode .bin firmware and automotive ECU images into S1/S2/S3 Motorola S-Record files locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'BIN to SREC Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIN to SREC Converter Online | Techolyze',
    description: 'Convert .bin binaries into Motorola S19/S28/S37 S-Record files in your browser.',
  },
};

const faqs = [
  {
    question: 'What is the difference between S1, S2, and S3 Motorola S-Records?',
    answer:
      'S1 uses 16-bit addresses (up to 64 KB, paired with S9 termination), S2 uses 24-bit addresses (up to 16 MB, paired with S8), and S3 uses 32-bit addresses (up to 4 GB, paired with S7). Auto mode selects the smallest valid width for your base address and file size.',
  },
  {
    question: 'Can I download the output as .s19 or .mot instead of .srec?',
    answer:
      'Yes. Use the Download Extension selector to save directly as .srec, .s19, .s28, .s37, or .mot depending on what your programmer expects.',
  },
  {
    question: 'Does this emit a valid S0 header record?',
    answer:
      'Yes. Every file begins with an S0 header record encoding your custom header string (default: techolyze.com) and a valid one’s-complement checksum.',
  },
  {
    question: 'Can I convert an SREC/S19 file back to BIN?',
    answer:
      'Yes. Use our SREC to BIN Converter to decode .srec, .s19, .s28, .s37, and .mot files back into raw .bin.',
  },
];

export default function BinToSrecPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="BIN to SREC (Motorola S-Record) Converter"
        appDescription="Convert raw .bin firmware and ECU calibration files into Motorola S-Record (.srec, .s19, .s28, .s37, .mot) files locally in your browser."
        breadcrumbTitle="BIN to SREC Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="BIN to SREC Converter" />
      <BinToSrecConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert BIN to Motorola S-Record"
        steps={[
          {
            title: 'Select Your .BIN File',
            body: 'Drop any raw .bin image from NXP/Freescale, Motorola, Tricore, or automotive ECU tools, or click Load Sample.',
          },
          {
            title: 'Set Base Address & Width',
            body: 'Enter your target start address (e.g. 0x0000 or 0x00080000) and leave Address Width on Auto to pick S1, S2, or S3 automatically.',
          },
          {
            title: 'Customize Header & Extension',
            body: 'Optionally edit the S0 header label and choose your preferred file extension (.srec, .s19, .s28, .s37, or .mot).',
          },
          {
            title: 'Convert & Download',
            body: 'Click Convert to SREC to inspect the generated records and download your flash-ready Motorola S-Record file.',
          },
        ]}
        howItWorksTitle="Inside Motorola S-Record Encoding"
        howItWorksParagraphs={[
          'Created by Motorola for embedded firmware distribution, the S-Record format encodes binary bytes as ASCII hexadecimal lines prefixed with a record type (S0 header, S1/S2/S3 data, S7/S8/S9 termination). Each line embeds a byte count, big-endian address, payload, and a one’s-complement checksum.',
          'Unlike Intel HEX which needs extra Extended Linear Address lines above 64 KB, S2 (24-bit) and S3 (32-bit) records carry full multi-megabyte addresses directly on every line—making SREC popular in automotive ECUs, Freescale/NXP S12/MPC5xxx, and industrial bootloaders.',
        ]}
        exampleTitle="Real BIN vs. Motorola S-Record Output"
        inputExampleLabel="Raw BIN Bytes (at Base 0x1000)"
        inputExampleCode={`00001000  E5 01 2E E5 1F 00 12 34  56 78 9A BC DE F0 11 22`}
        outputExampleLabel="Generated S1/S9 S-Record Output"
        outputExampleCode={`S00E0000746563686F6C797A652E636F6DB6
S1131000E5012EE51F00123456789ABCDEF01122EE
S9030000FC`}
        specTitle="Motorola S-Record Format Reference"
        specRows={[
          { field: 'S0 Header', spec: '2-byte 0x0000 + ASCII text', notes: 'Identifies the module or vendor name; ignored by flash memory loaders.' },
          { field: 'S1 / S9', spec: '16-bit address (2 bytes)', notes: 'Used for 0x0000–0xFFFF address spaces (.s19).' },
          { field: 'S2 / S8', spec: '24-bit address (3 bytes)', notes: 'Used for 0x000000–0xFFFFFF address spaces (.s28).' },
          { field: 'S3 / S7', spec: '32-bit address (4 bytes)', notes: 'Used for full 32-bit microcontroller/ECU flash (.s37).' },
        ]}
        useCasesTitle="Common BIN to SREC Use Cases"
        useCases={[
          'Preparing NXP S12, ColdFire, or PowerPC MPC5xxx automotive calibration binaries for flashing.',
          'Converting raw objcopy .bin artifacts into .s19 or .mot files for legacy industrial programmers.',
          'Verifying S-Record checksums before flashing embedded targets.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If you force S1 on a binary larger than 64 KB or above 0xFFFF, switch Address Width to Auto, S2, or S3.',
          'Some automotive flashers specifically check the file extension (.s19 vs .mot); use the Download Extension dropdown before saving.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="bin-to-srec" />
    </>
  );
}
