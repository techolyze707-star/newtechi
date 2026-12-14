import NepaliTextConverterClient from '@/components/converters/NepaliTextConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/kantipur-to-unicode';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Kantipur to Unicode Converter Online Free (Nepali Font) | Techolyze',
  description:
    'Convert legacy Kantipur Nepali font text into clean UTF-8 Devanagari Unicode instantly in your browser. Fixes short-i, reph, and special Kantipur glyphs.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Kantipur to Unicode Converter Online Free',
    description:
      'Decode legacy Kantipur newspaper & office documents into modern Nepali Unicode locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Kantipur to Unicode Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kantipur to Unicode Converter Free | Techolyze',
    description: 'Convert Kantipur legacy Nepali font text to standard Unicode.',
  },
};

const faqs = [
  {
    question: 'What is the Kantipur font and why convert it to Unicode?',
    answer:
      'Kantipur is a classic legacy Nepali TrueType font widely used in newspapers, publishing houses, and older Word files. Converting Kantipur text to Unicode makes it readable on modern phones, browsers, and search engines without installing the Kantipur font.',
  },
  {
    question: 'How is Kantipur different from Preeti?',
    answer:
      'Kantipur shares most of Preeti’s keyboard layout but uses distinct glyph codes for several conjuncts and punctuation symbols (such as ç, Í, Î, and =). This converter handles those Kantipur-specific mappings alongside Devanagari cluster reordering.',
  },
  {
    question: 'Can I convert Unicode back to Kantipur?',
    answer:
      'Yes. Use our Unicode to Kantipur Converter to transform modern Unicode text back into Kantipur layout.',
  },
  {
    question: 'Are my documents uploaded to a server?',
    answer:
      'No. All conversion runs strictly in browser memory.',
  },
];

export default function KantipurToUnicodePage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Kantipur to Unicode Converter"
        appDescription="Convert legacy Kantipur Nepali font text into standard UTF-8 Nepali Unicode locally in your browser."
        breadcrumbTitle="Kantipur to Unicode Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Kantipur to Unicode Converter" />
      <NepaliTextConverterClient mode="kantipur-to-unicode" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Kantipur Font to Unicode"
        steps={[
          { title: 'Copy Kantipur Text', body: 'Select and copy text formatted in the Kantipur font from MS Word, PageMaker, or PDF files.' },
          { title: 'Paste into Input Panel', body: 'Paste the raw ASCII-like Kantipur string into the left box.' },
          { title: 'Automatic Reordering', body: 'The tool resolves Kantipur conjuncts, short-i (ि), and reph (र्) into valid Devanagari Unicode.' },
          { title: 'Copy or Download Unicode', body: 'Copy the clean Unicode text or save it as a UTF-8 .txt file.' },
        ]}
        howItWorksTitle="Preserving Legacy Nepali Print Archives in Unicode"
        howItWorksParagraphs={[
          'For decades, Nepali newspapers and government offices authored documents in Kantipur TT. Because Kantipur relies on custom font-to-glyph bindings over standard Latin ASCII codes, pasting it into modern web editors produces unreadable characters.',
          'This converter applies Kantipur glyph normalization followed by Devanagari logical reordering, turning archived articles into clean, searchable UTF-8 Unicode.',
        ]}
        exampleTitle="Kantipur Input vs. Unicode Output"
        inputExampleLabel="Kantipur Text"
        inputExampleCode={`gd:t], g]kfn ;'Gb/ b]z xf].`}
        outputExampleLabel="Converted Nepali Unicode"
        outputExampleCode={`नमस्ते, नेपाल सुन्दर देश हो।`}
        specTitle="Supported Kantipur Mappings"
        specRows={[
          { field: 'Conjuncts', spec: 'ç (क्र), Í (त्र), Î (ज्ञ), If (क्ष)', notes: 'Resolves Kantipur-specific extended character codes.' },
          { field: 'Short-i & Reph', spec: 'l + C -> Cि, C + { -> र्C', notes: 'Full Devanagari cluster reordering.' },
          { field: 'Digits', spec: '!) ! @ # $ % ^ & * (', notes: 'Converts Kantipur numerals to ०–९.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Zero server requests during conversion.' },
        ]}
        useCasesTitle="Common Kantipur to Unicode Use Cases"
        useCases={[
          'Digitizing legacy Nepali newspaper clippings and print archives for web publishing.',
          'Converting old municipal or legal Word templates into modern Google Docs.',
          'Extracting readable Nepali text from legacy PDFs.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your source document actually uses Fontasy Himali TT rather than Kantipur, switch to our Fontasy Himali to Unicode Converter.',
          'Need to go back to Kantipur for InDesign? Use Unicode to Kantipur.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="kantipur-to-unicode" />
    </>
  );
}
