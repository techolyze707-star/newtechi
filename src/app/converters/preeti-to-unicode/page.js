import NepaliTextConverterClient from '@/components/converters/NepaliTextConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/preeti-to-unicode';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Preeti to Unicode Converter Online Free (Nepali Font Converter) | Techolyze',
  description:
    'Convert legacy Preeti font text into clean Nepali Devanagari Unicode instantly in your browser. Fixes short-i (ि) and reph (र्) reordering automatically.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Preeti to Unicode Converter Online Free',
    description:
      'Instant, accurate Preeti to Nepali Unicode converter with automatic conjunct and matra reordering. Zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Preeti to Unicode Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preeti to Unicode Converter Online Free | Techolyze',
    description: 'Convert Preeti font text to standard Nepali Unicode in real time.',
  },
};

const faqs = [
  {
    question: 'Why does Preeti text look like English symbols when pasted online?',
    answer:
      'Preeti is a legacy 8-bit ASCII-mapped font where Devanagari letters are stored as English characters (like gd:t] for नमस्ते). Converting Preeti to UTF-8 Unicode ensures your Nepali text displays cleanly on websites, mobile phones, Facebook, and Google Docs without installing the Preeti font.',
  },
  {
    question: 'Does it fix short-i (ि) and reph (र्) letter positions automatically?',
    answer:
      'Yes. In Preeti, short-i (l) is typed before the consonant and reph ({) after the syllable. Our converter automatically reorders them to logical Unicode Devanagari positions (such as ls -> कि and sd{ -> कर्म).',
  },
  {
    question: 'Can I convert Unicode back to Preeti?',
    answer:
      'Yes. Use our companion Unicode to Preeti Converter whenever you need to paste Unicode text back into older desktop publishing tools.',
  },
  {
    question: 'Is my Nepali document private?',
    answer:
      'Yes. Everything executes locally inside your browser with zero server uploads.',
  },
];

export default function PreetiToUnicodePage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Preeti to Unicode Converter"
        appDescription="Convert legacy Preeti font text into standard Nepali Devanagari Unicode locally in your browser with automatic matra and reph reordering."
        breadcrumbTitle="Preeti to Unicode Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Preeti to Unicode Converter" />
      <NepaliTextConverterClient mode="preeti-to-unicode" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Preeti to Nepali Unicode"
        steps={[
          { title: 'Copy Preeti Text from Word or PDF', body: 'Copy the raw Preeti-encoded text from Microsoft Word, PageMaker, or legacy Nepali documents.' },
          { title: 'Paste into Left Input Box', body: 'Paste your Preeti text (e.g., gd:t], g]kfn) into the editor—conversion runs live as you type or paste.' },
          { title: 'Verify Matra & Conjunct Output', body: 'Inspect the Nepali Unicode output on the right; short-i (ि), reph (र्), and conjuncts (क्ष, त्र, ज्ञ) are reordered automatically.' },
          { title: 'Copy or Download .TXT', body: 'Click Copy Output to paste anywhere on the web, email, or social media, or download a UTF-8 .txt file.' },
        ]}
        howItWorksTitle="Visual Legacy Encoding vs. Logical Devanagari Unicode"
        howItWorksParagraphs={[
          'Legacy Nepali fonts like Preeti store glyphs visually according to keystrokes on a physical layout: the short-i vowel sign (l) sits to the left of a consonant, half letters use uppercase keys (S, T, G), and the reph (र्) sits after the vowel sign ({).',
          'Modern UTF-8 Devanagari Unicode stores characters in phonetic/logical order so search engines, screen readers, and mobile keyboards work consistently. Our engine maps every multi-character Preeti sequence and applies Devanagari cluster reordering in real time.',
        ]}
        exampleTitle="Preeti Input vs. Unicode Output"
        inputExampleLabel="Preeti Font Text"
        inputExampleCode={`gd:t], g]kfn ;'Gb/ b]z xf]. sd{ ug{'k5{.`}
        outputExampleLabel="Converted Nepali Unicode"
        outputExampleCode={`नमस्ते, नेपाल सुन्दर देश हो। कर्म गर्नु पर्छ।`}
        specTitle="Key Preeti-to-Unicode Rules"
        specRows={[
          { field: 'Short-i (l)', spec: 'l + Consonant -> Consonant + ि', notes: 'Automatically reorders across half-consonant clusters.' },
          { field: 'Reph ({)', spec: 'Consonant + { -> र् + Consonant', notes: 'Handles words like कर्म, धर्म, वर्ष accurately.' },
          { field: 'Conjuncts', spec: 'If -> क्ष, q -> त्र, 1 -> ज्ञ', notes: 'Multi-character patterns matched longest-first.' },
          { field: 'Digits', spec: '!) ! @ # $ % ^ & * (', notes: 'Maps legacy Preeti digits to ०–९.' },
        ]}
        useCasesTitle="Common Preeti to Unicode Use Cases"
        useCases={[
          'Publishing older government notices, legal drafts, and academic theses onto modern websites.',
          'Making legacy Nepali Word documents searchable in Google Drive and editable on smartphones.',
          'Preparing Nepali content for CMS platforms, blogs, and email newsletters.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If a word came from Kantipur or Fontasy Himali with special conjunct symbols, try our dedicated Kantipur to Unicode or Fontasy Himali to Unicode converters.',
          'For typing new Nepali text directly using English letters, use Romanized to Nepali Unicode.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="preeti-to-unicode" />
    </>
  );
}
