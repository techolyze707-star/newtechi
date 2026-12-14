import NepaliTextConverterClient from '@/components/converters/NepaliTextConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/romanized-to-unicode';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'English to Nepali Unicode Converter (Romanized Nepali Typing) | Techolyze',
  description:
    'Type Nepali in English phonetics (e.g., namaste, nepal) and get instant Nepali Devanagari Unicode output. Free online Romanized Nepali typing tool.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Romanized to Nepali Unicode Converter — English to Nepali Typing',
    description:
      'Real-time phonetic English to Nepali Unicode typing tool with smart conjunct handling. Zero install, 100% browser-based.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Romanized to Nepali Unicode Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'English to Nepali Unicode Typing Tool | Techolyze',
    description: 'Type English phonetics and convert to Nepali Unicode in real time.',
  },
};

const faqs = [
  {
    question: 'How do I type half-letters (conjuncts) in Romanized Nepali?',
    answer:
      'Simply type consonants next to each other without a vowel between them—for example, typing "namaste" automatically joins स + त into स्ते (नमस्ते), and "kripaya" or "prem" builds half-consonant clusters automatically.',
  },
  {
    question: 'How do I type retroflex ट, ठ, ड, ढ, ण vs. dental त, थ, द, ध, न?',
    answer:
      'Use lowercase t, th, d, dh, n for dental letters (त, थ, द, ध, न) and uppercase T, Th, D, Dh, N (or doubled tt, tth, dd, ddh, nn) for retroflex letters (ट, ठ, ड, ढ, ण).',
  },
  {
    question: 'Can I also get Preeti font output from Romanized English?',
    answer:
      'Yes! Use our Romanized to Preeti Converter if you need legacy Preeti font encoding instead of Unicode.',
  },
  {
    question: 'Does this work on mobile phones without installing a Nepali keyboard?',
    answer:
      'Yes. Any browser on Android, iOS, Windows, or macOS can type phonetic English here and copy standard Nepali Unicode.',
  },
];

export default function RomanizedToUnicodePage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Romanized to Nepali Unicode Converter"
        appDescription="Type Nepali phonetically in English letters and convert in real time to standard Devanagari Nepali Unicode in your browser."
        breadcrumbTitle="Romanized to Nepali Unicode"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Romanized to Nepali Unicode" />
      <NepaliTextConverterClient mode="romanized-to-unicode" />
      <BinaryGuideLayout
        quickStartTitle="How to Type Nepali in English (Romanized to Unicode)"
        steps={[
          { title: 'Type Phonetic English Words', body: 'Type Nepali words naturally using English letters—like "namaste", "kathmandu", or "hami nepali houm".' },
          { title: 'Use Long Vowels & Retroflex Keys', body: 'Type aa/ii/uu for आ/ई/ऊ matras and T/D/N (or tt/dd/nn) for ट/ड/ण.' },
          { title: 'Add Modifiers & Punctuation', body: 'Use * for anusvara (ं), ** for chandrabindu (ँ), and | for Nepali danda (।).' },
          { title: 'Copy & Paste Anywhere', body: 'Click Copy Output to paste standard UTF-8 Nepali text into Facebook, WhatsApp, Docs, or email.' },
        ]}
        howItWorksTitle="Syllable-Aware Phonetic Parsing for Nepali"
        howItWorksParagraphs={[
          'Unlike naive letter-by-letter transliteration, Nepali words rely on consonant-vowel syllables and inherent schwa deletion at word boundaries. Our phonetic parser scans each word left-to-right, pairing consonants with following vowel matras (ा, ि, ी, ु, ू, े, ै, ओ/ौ) and inserting halant (्) automatically when two consonants meet.',
          'Everything runs synchronously in browser memory with zero network lag, making it fast enough for long articles, social posts, and official correspondence.',
        ]}
        exampleTitle="Phonetic Input vs. Nepali Unicode"
        inputExampleLabel="Romanized Input"
        inputExampleCode={`namaste nepal | hami nepali houm |`}
        outputExampleLabel="Nepali Unicode Output"
        outputExampleCode={`नमस्ते नेपाल । हामी नेपाली हौँ ।`}
        specTitle="Romanized Typing Cheat Sheet"
        specRows={[
          { field: 'Vowels', spec: 'a, aa, i, ii/ee, u, uu/oo, e, ai, o, au', notes: 'Works both standalone at word start and as matras after consonants.' },
          { field: 'Dental vs Retroflex', spec: 't/th/d/dh/n vs T/Th/D/Dh/N', notes: 'Doubled tt, dd, nn also map to ट, ड, ण.' },
          { field: 'Conjuncts', spec: 'ksh / tra / gya / shr', notes: 'Maps to क्ष, त्र, ज्ञ, श्र; adjacent consonants auto-join with ्.' },
          { field: 'Modifiers & Digits', spec: '* (ं), ** (ँ), H (ः), | (।), 0-9 (०-९)', notes: 'Supports full Nepali numerals and punctuation.' },
        ]}
        useCasesTitle="Common Romanized to Unicode Use Cases"
        useCases={[
          'Writing Nepali emails, essays, and blog posts on computers without a Devanagari keyboard layout.',
          'Quickly composing Nepali messages for Facebook, WhatsApp, and Viber.',
          'Drafting Unicode text before converting to Preeti or Kantipur for print layouts.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'To force a long vowel matra like ा instead of inherent a, type double-a (e.g., nepaal -> नेपाल, kaathmandu -> काठमान्डु).',
          'Need Preeti font encoding instead of Unicode? Switch to Romanized to Preeti.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="romanized-to-unicode" />
    </>
  );
}
