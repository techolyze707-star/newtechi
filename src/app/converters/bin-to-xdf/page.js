import BinToXdfConverterClient from '@/components/converters/BinToXdfConverterClient';
import { BinaryClusterLinks, ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/bin-to-xdf';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'BIN to XDF Generator Online (TunerPro XDF from .BIN) | Techolyze',
  description:
    'Scan raw .bin ECU files for calibration map regions and generate a TunerPro-compatible .xdf definition file locally in your browser. Edit rows, columns, bit-width, and endianness.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'BIN to XDF Generator Online (TunerPro Definition Builder)',
    description:
      'Auto-detect data blocks in .bin calibration files, customize table dimensions, and export XDFFORMAT v1.70 .xdf files with zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'BIN to XDF Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIN to XDF Generator Online | Techolyze',
    description: 'Auto-detect calibration blocks in .bin files and export TunerPro .xdf XML locally.',
  },
};

const faqs = [
  {
    question: 'Can a .bin file automatically produce a complete TunerPro .xdf with real map names?',
    answer:
      'Raw .bin files contain bytes without human-readable labels or scaling formulas. This tool detects contiguous non-empty data blocks, suggests grid dimensions, and builds a valid XDFFORMAT v1.70 skeleton so you can rename maps and set math equations faster in TunerPro.',
  },
  {
    question: 'Can I customize Rows, Columns, 8/16/32-bit, and Endianness before downloading?',
    answer:
      'Yes. Every detected region can be toggled on/off, renamed, and tuned for exact Hex Offset, Rows, Columns, Element Bit Size (8/16/32-bit), and Little/Big-Endian order—plus you can add custom map offsets manually.',
  },
  {
    question: 'What TunerPro version does the generated .xdf support?',
    answer:
      'It outputs standard XDFFORMAT version 1.70 XML with <XDFHEADER>, <BASEOFFSET>, <XDFTABLE>, and <XDFCONSTANT> elements compatible with TunerPro and TunerPro RT.',
  },
  {
    question: 'Do I have to upload my ECU binary to generate the .xdf?',
    answer:
      'No. Region scanning and XDF XML generation run 100% locally in your browser memory.',
  },
];

export default function BinToXdfPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="BIN to XDF TunerPro Definition Generator"
        appDescription="Detect candidate calibration regions in raw .bin files and generate editable TunerPro XDFFORMAT v1.70 .xdf files locally in your browser."
        breadcrumbTitle="BIN to XDF Generator"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="BIN to XDF Generator" />
      <BinToXdfConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Generate a TunerPro .XDF from a .BIN File"
        steps={[
          {
            title: 'Upload Your ECU .BIN',
            body: 'Drop any raw .bin binary image. The scanner immediately highlights non-empty data blocks separated by 0x00/0xFF padding.',
          },
          {
            title: 'Tune Region Scan Sensitivity',
            body: 'Adjust Silence Threshold and Min Region Bytes, then click Rescan to capture smaller scalars or merge larger tables.',
          },
          {
            title: 'Edit Table Layouts & Add Custom Maps',
            body: 'Rename detected maps, tweak Hex Offset, Rows, Cols, 8/16/32-bit width, and LE/BE endianness—or click + Add Custom Map.',
          },
          {
            title: 'Export & Open in TunerPro',
            body: 'Click Generate .XDF to preview the XDFFORMAT v1.70 XML and download your .xdf file to load alongside your .bin in TunerPro.',
          },
        ]}
        howItWorksTitle="Why Use a Skeleton XDF Generator?"
        howItWorksParagraphs={[
          'Building a TunerPro .xdf definition from scratch in a hex editor requires hunting down candidate table offsets and manually creating dozens of XML header, axis, and stride tags. Our scanner automates the tedious structural work by locating active non-blank blocks and inferring candidate 2D grid dimensions (such as 16x16, 12x12, or 8x8).',
          'Each selected block is emitted as a standards-compliant <XDFTABLE> (for multi-cell arrays) or <XDFCONSTANT> (for 1x1 scalars) with accurate mmedaddress, mmedelementsizebits, and row/column strides—ready to open in TunerPro for final axis unit and math factor calibration.',
        ]}
        exampleTitle="Detected Region vs. TunerPro .XDF Output"
        inputExampleLabel="Detected Map Region in .BIN"
        inputExampleCode={`Offset: 0x0030 | Size: 32 bytes | Suggested: 4x4 (16-bit LE)`}
        outputExampleLabel="Generated XDFFORMAT v1.70 Output"
        outputExampleCode={`<XDFFORMAT version="1.70">
  <XDFHEADER>
    <deftitle>Sample ECU Calibration</deftitle>
    <BASEOFFSET offset="0x0000" subtract="0" />
  </XDFHEADER>
  <XDFTABLE uniqueid="0x1000" flags="0x0">
    <title>Detected Map 2 (0x0030)</title>
    <XDFAXIS id="z">
      <EMBEDDEDDATA mmedtypeflags="0x1" mmedaddress="0x0030" mmedelementsizebits="16" mmedrowcount="4" mmedcolcount="4" mmedmajorstridebits="16" mmedminorstridebits="64" />
    </XDFAXIS>
  </XDFTABLE>
</XDFFORMAT>`}
        specTitle="Generated TunerPro XDF Element Spec"
        specRows={[
          { field: 'XDF Version', spec: 'XDFFORMAT 1.70', notes: 'Supported by modern TunerPro and TunerPro RT releases.' },
          { field: 'Multi-Cell Maps', spec: '<XDFTABLE> with X/Y/Z axes', notes: 'Includes computed major/minor stride bits from element bit-width and columns.' },
          { field: '1x1 Scalars', spec: '<XDFCONSTANT>', notes: 'Automatically emitted whenever Rows = 1 and Cols = 1.' },
          { field: 'Endianness Flag', spec: 'mmedtypeflags 0x1 (LE) / 0x0 (BE)', notes: 'Configurable per table in the interactive editor.' },
        ]}
        useCasesTitle="Common BIN to XDF Use Cases"
        useCases={[
          'Bootstrapping a fresh TunerPro .xdf definition for an undocumented ECU .bin dump.',
          'Quickly generating valid <XDFTABLE> XML blocks for known hex offsets without manual XML typing.',
          'Reviewing active memory blocks alongside our BIN to XML and BIN to XCAL converters.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Auto-detected dimensions are structural estimates from block length—always verify table axes and scaling math inside TunerPro before editing live calibrations.',
          'If your .bin has mostly dense code with few 0x00/0xFF gaps, increase Min Region Bytes or use + Add Custom Map for known addresses.',
        ]}
        faqs={faqs}
      />

      <BinaryClusterLinks currentSlug="bin-to-xdf" />
    </>
  );
}
