import NepaliTextConverterClient from '@/components/converters/NepaliTextConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/fontasy-himali-to-unicode';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Fontasy Himali to Unicode Converter Online Free (Nepali Font) | Techolyze',
  description:
    'Convert legacy Fontasy Himali TT Nepali font text into standard UTF-8 Devanagari Unicode locally in your browser. Supports special Himali conjuncts and matra reordering.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Fontasy Himali to Unicode Converter Online Free',
    description:
      'Decode Fontasy Himali TT documents into modern Nepali Unicode instantly in your browser with zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Fontasy Himali to Unicode Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fontasy Himali to Unicode Converter Free | Techolyze',
    description: 'Convert Fontasy Himali Nepali font text to standard Unicode instantly.',
  },
};

const faqs = [
  {
    question: 'What is Fontasy Himali TT?',
    answer:
      'Fontasy Himali TT is a widely used legacy TrueType Nepali font found in older government documents, academic papers, and desktop publishing templates across Nepal. Converting it to Unicode ensures anyone can read and edit the text without installing legacy fonts.',
  },
  {
    question: 'Does this converter handle Fontasy Himali special conjunct characters?',
    answer:
      'Yes. Extended Himali ligatures (such as Ì, Í, Î, Ï, Ñ, Ò, Ó, Ô, Õ, Ö, ×, Ø, Ù, Ú) and standard Preeti-compatible glyphs are normalized before Devanagari short-i and reph reordering.',
  },
  {
    question: 'Can I convert the resulting Unicode into Preeti or Kantipur?',
    answer:
      'Yes. Copy the converted Unicode output and paste it into Unicode to Preeti or Unicode to Kantipur if needed.',
  },
  {
    question: 'Is my text stored or uploaded anywhere?',
    answer:
      'No. All Fontasy Himali decoding happens locally inside your browser.',
  },
];

export default function FontasyHimaliToUnicodePage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Fontasy Himali to Unicode Converter"
        appDescription="Convert legacy Fontasy Himali TT Nepali font text into standard UTF-8 Devanagari Unicode locally in your browser."
        breadcrumbTitle="Fontasy Himali to Unicode"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Fontasy Himali to Unicode" />
      <NepaliTextConverterClient mode="fontasy-himali-to-unicode" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Fontasy Himali Font to Unicode"
        steps={[
          { title: 'Copy Fontasy Himali Text', body: 'Copy legacy Nepali text formatted in Fontasy Himali TT from Word, PDF, or PageMaker.' },
          { title: 'Paste into Input Editor', body: 'Paste the text into the left box to trigger instant client-side decoding.' },
          { title: 'Verify Conjuncts & Matras', body: 'Check the right panel—Fontasy Himali ligatures, short-i (ि), and reph (र्) are reordered automatically.' },
          { title: 'Copy or Download Unicode', body: 'Copy the UTF-8 Nepali Unicode output or save it as a .txt file.' },
        ]}
        howItWorksTitle="Decoding Fontasy Himali TT Legacy Glyphs"
        howItWorksParagraphs={[
          'Fontasy Himali TT shares a base layout with Preeti and Kantipur while introducing dedicated extended character slots for common Devanagari conjuncts such as क्र, त्र, क्ष, श्र, द्व, द्ध, and ह्म.',
          'Our decoder expands those Fontasy Himali ligatures first, runs longest-match Nepali consonant/matra mapping, and reorders visual short-i and reph marks into logical UTF-8 Devanagari Unicode.',
        ]}
        exampleTitle="Fontasy Himali Input vs. Unicode Output"
        inputExampleLabel="Fontasy Himali Text"
        inputExampleCode={`gd:t], g]kfn ;'Gb/ b]z xf].`}
        outputExampleLabel="Converted Nepali Unicode"
        outputExampleCode={`नमस्ते, नेपाल सुन्दर देश हो।`}
        specTitle="Fontasy Himali Special Glyph Support"
        specRows={[
          { field: 'Extended Conjuncts', spec: 'Ì (क्र), Í (त्र), Î (क्ष), Ï (श्र)', notes: 'Decoded prior to base glyph mapping.' },
          { field: 'Compound Ligatures', spec: 'Ñ (द्य), Ò (द्व), Ó (द्ध), Ô (त्त), Õ (क्त)', notes: 'Restores multi-consonant Unicode sequences.' },
          { field: 'H-Clusters', spec: 'Ø (ह्म), Ù (ह्य), Ú (ह्र)', notes: 'Preserves Sanskrit/Nepali conjuncts cleanly.' },
          { field: 'Matra Reordering', spec: 'ि and र्', notes: 'Automatic visual-to-logical Devanagari normalization.' },
        ]}
        useCasesTitle="Common Fontasy Himali to Unicode Use Cases"
        useCases={[
          'Recovering readable Nepali text from legacy government, court, and NGO documents.',
          'Migrating archived Fontasy Himali Word files to Google Docs and modern CMS editors.',
          'Standardizing mixed Preeti/Kantipur/Himali archives into uniform UTF-8 Unicode.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your document mixes Fontasy Himali with Preeti paragraphs, this converter decodes both cleanly.',
          'Need to type fresh Nepali text without installing a keyboard? Try Romanized to Nepali Unicode.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="fontasy-himali-to-unicode" />
    </>
  );
}
