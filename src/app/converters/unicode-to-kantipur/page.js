import NepaliTextConverterClient from '@/components/converters/NepaliTextConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/unicode-to-kantipur';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Unicode to Kantipur Converter Online Free (Nepali Font) | Techolyze',
  description:
    'Convert Nepali Devanagari Unicode text into legacy Kantipur font encoding instantly in your browser. Ready to paste into PageMaker, CorelDRAW, and MS Word.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Unicode to Kantipur Converter Online Free',
    description:
      'Convert modern Nepali Unicode into Kantipur font codes with visual short-i and reph placement. 100% browser-based.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Unicode to Kantipur Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unicode to Kantipur Converter Free | Techolyze',
    description: 'Convert Nepali Unicode text to Kantipur font encoding instantly.',
  },
};

const faqs = [
  {
    question: 'Why does the output look like English characters after converting to Kantipur?',
    answer:
      'Kantipur is a legacy ASCII-mapped font. Once you paste the output into MS Word, PageMaker, or CorelDRAW and set the font family to Kantipur, all Nepali characters will render cleanly.',
  },
  {
    question: 'Does it reorder short-i (ि) and reph (र्) for Kantipur?',
    answer:
      'Yes. Logical Unicode ि moves before its consonant cluster as l, and logical र् reph moves after the syllable as { so Kantipur renders words like कि and कर्म accurately.',
  },
  {
    question: 'Can I convert Kantipur back to Unicode?',
    answer:
      'Yes. Use our Kantipur to Unicode Converter anytime.',
  },
  {
    question: 'Is this converter free and private?',
    answer:
      'Yes, 100% free with zero uploads—all processing runs locally in your browser.',
  },
];

export default function UnicodeToKantipurPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Unicode to Kantipur Converter"
        appDescription="Convert standard Nepali Devanagari Unicode text into legacy Kantipur font encoding locally in your browser."
        breadcrumbTitle="Unicode to Kantipur Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Unicode to Kantipur Converter" />
      <NepaliTextConverterClient mode="unicode-to-kantipur" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Unicode to Kantipur Font"
        steps={[
          { title: 'Paste Nepali Unicode Text', body: 'Type or paste modern Nepali Unicode text from the web or Romanized typing into the left panel.' },
          { title: 'Instant Visual Encoding', body: 'The right panel automatically translates consonants, vowels, matras, and digits into Kantipur codes.' },
          { title: 'Copy Converted Output', body: 'Click Copy Output or download as a .txt file.' },
          { title: 'Apply Kantipur Font in Word/PageMaker', body: 'Paste into your desktop editor and apply the Kantipur font face.' },
        ]}
        howItWorksTitle="Logical Unicode to Visual Kantipur Mapping"
        howItWorksParagraphs={[
          'Print layouts in Adobe PageMaker, CorelDRAW, and older Word templates still depend on non-Unicode fonts like Kantipur. Pasting Unicode directly into those apps produces broken boxes or misplaced matras.',
          'Our encoder performs logical-to-visual Devanagari reordering first (moving short-i before the consonant cluster and reph after the syllable) and then maps every Devanagari character to its exact Kantipur keystroke code.',
        ]}
        exampleTitle="Unicode Input vs. Kantipur Output"
        inputExampleLabel="Nepali Unicode"
        inputExampleCode={`नमस्ते, नेपाल सुन्दर देश हो। कर्म गर्नु पर्छ।`}
        outputExampleLabel="Kantipur Font Encoding"
        outputExampleCode={`gd:t], g]kfn ;'Gb/ b]z xf]. sd{ ug{'k5{.`}
        specTitle="Unicode-to-Kantipur Conversion Details"
        specRows={[
          { field: 'Short-i (ि)', spec: 'कि -> ls', notes: 'Moves l before consonant cluster.' },
          { field: 'Reph (र्)', spec: 'कर्म -> sd{', notes: 'Moves { after target syllable.' },
          { field: 'Conjuncts', spec: 'क्ष, त्र, ज्ञ, श्र', notes: 'Encoded using standard legacy multi-key sequences.' },
          { field: 'Nepali Digits', spec: '०–९ -> !)–(', notes: 'Preserves Devanagari numerals in Kantipur.' },
        ]}
        useCasesTitle="Common Unicode to Kantipur Use Cases"
        useCases={[
          'Preparing web-authored Nepali articles for legacy newspaper and book typesetting.',
          'Submitting documents to offices that require Kantipur or Preeti font formatting.',
          'Creating invitations, banners, and print designs in CorelDRAW or Photoshop.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Make sure the Kantipur TTF font is installed on your computer before selecting it in Word or CorelDRAW.',
          'If your printer requires Preeti instead of Kantipur, use Unicode to Preeti.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="unicode-to-kantipur" />
    </>
  );
}
