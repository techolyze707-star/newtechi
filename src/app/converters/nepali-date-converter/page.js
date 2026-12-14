import NepaliDateConverterClient from '@/components/converters/NepaliDateConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/nepali-date-converter';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Nepali Date Converter (BS to AD & AD to BS) — Bikram Sambat | Techolyze',
  description:
    'Accurate Bikram Sambat (BS) to Gregorian (AD) and AD to BS Nepali date converter (2000–2099 BS). Includes today’s Nepali date, monthly BS calendar grid, and age calculator.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Nepali Date Converter (BS ↔ AD) | Bikram Sambat Calendar',
    description:
      'Convert Nepali BS dates to English AD dates and AD to BS instantly with verified Nepal Panchanga month lengths (2000–2099 BS).',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Nepali Date Converter BS to AD' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nepali Date Converter (BS ↔ AD) | Techolyze',
    description: 'Accurate Bikram Sambat to Gregorian (BS ↔ AD) converter and Nepali calendar.',
  },
};

const faqs = [
  {
    question: 'What is the difference between BS (Bikram Sambat) and AD (Gregorian)?',
    answer:
      'Bikram Sambat (BS) is Nepal’s official lunisolar calendar, approximately 56 years and 8.5 months ahead of the Gregorian (AD) calendar. Each BS month varies between 29 and 32 days depending on solar transit calculations.',
  },
  {
    question: 'Which years are supported by this Nepali Date Converter?',
    answer:
      'The lookup table covers 100 full Bikram Sambat years from 2000 BS to 2099 BS (equivalent to April 14, 1943 AD through April 2043 AD), including accurate month lengths for 2080, 2081, 2082, 2083 BS and beyond.',
  },
  {
    question: 'Can I calculate my exact age from my Nepali birth date (BS)?',
    answer:
      'Yes. Select your Bikram Sambat birth year, month, and day in the BS to AD panel—your exact age in years, months, and days is displayed immediately beneath the converted AD date.',
  },
  {
    question: 'Does this date converter work offline?',
    answer:
      'Yes. All date math and the 2000–2099 BS lookup table run locally in your browser with zero server calls.',
  },
];

export default function NepaliDateConverterPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Nepali Date Converter (BS to AD & AD to BS)"
        appDescription="Convert Bikram Sambat (BS) dates to English Gregorian (AD) dates and AD to BS across 2000–2099 BS locally in your browser."
        breadcrumbTitle="Nepali Date Converter (BS ↔ AD)"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Nepali Date Converter (BS ↔ AD)" />
      <NepaliDateConverterClient />
      <BinaryGuideLayout
        quickStartTitle="How to Convert Bikram Sambat (BS) and English (AD) Dates"
        steps={[
          { title: 'Check Today’s Nepali Date', body: 'View today’s Bikram Sambat date in both Nepali Devanagari and English at the top of the tool.' },
          { title: 'Convert BS to AD', body: 'Select any BS Year (2000–2099), BS Month (Baisakh–Chaitra), and BS Day to see the exact AD date and weekday.' },
          { title: 'Convert AD to BS', body: 'Pick any Gregorian Year (1943–2043), Month, and Day to get the matching BS date in Nepali and English.' },
          { title: 'Browse Monthly Calendar & Age', body: 'Click any day on the interactive BS month grid to inspect its AD equivalent and exact age.' },
        ]}
        howItWorksTitle="Why BS to AD Conversion Requires a Lookup Table"
        howItWorksParagraphs={[
          'Unlike the Gregorian calendar with fixed month lengths and a 4-year leap rule, Bikram Sambat months follow astronomical solar sankranti calculations—meaning a month like Jestha or Ashadh can have 31 or 32 days in one year and 30 or 31 in another.',
          'Our converter uses the standard Nepal Panchanga month-length lookup table anchored at 2000-01-01 BS = April 14, 1943 AD, calculating exact day offsets in UTC so timezone shifts on your computer never cause off-by-one-day bugs.',
        ]}
        exampleTitle="Landmark BS ↔ AD Conversions"
        inputExampleLabel="Bikram Sambat (BS)"
        inputExampleCode={`2080-01-01 BS (Baisakh 1, 2080)
2081-01-01 BS (Baisakh 1, 2081)
2082-01-01 BS (Baisakh 1, 2082)
2083-01-01 BS (Baisakh 1, 2083)`}
        outputExampleLabel="Gregorian (AD)"
        outputExampleCode={`2023-04-14 AD (Friday)
2024-04-13 AD (Saturday)
2025-04-14 AD (Monday)
2026-04-14 AD (Tuesday)`}
        specTitle="Nepali Date Converter Specifications"
        specRows={[
          { field: 'Supported BS Range', spec: '2000 BS – 2099 BS', notes: '100 full Bikram Sambat years.' },
          { field: 'Supported AD Range', spec: '1943-04-14 – 2043-04-13', notes: 'Full Gregorian parity.' },
          { field: 'Anchor Epoch', spec: '2000-01-01 BS = 1943-04-14 AD', notes: 'Computed in UTC to avoid local DST drift.' },
          { field: 'Extras', spec: 'Age Calculator + Monthly Grid', notes: 'Shows both Nepali (०–९) and English digits.' },
        ]}
        useCasesTitle="Common BS ↔ AD Date Use Cases"
        useCases={[
          'Converting Nepali citizenship, passport, and academic transcript BS birthdates to AD for visa applications.',
          'Checking Nepali New Year (Baisakh 1) and festival dates against international schedules.',
          'Verifying exact age and weekday of birth for official forms.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If a BS day selector resets when switching months, that month has fewer days (e.g., 29 or 30 instead of 31 or 32).',
          'Need to type Nepali dates in Unicode or Preeti for official forms? Try Romanized to Nepali Unicode or Preeti to Unicode.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="nepali" currentSlug="nepali-date-converter" />
    </>
  );
}
