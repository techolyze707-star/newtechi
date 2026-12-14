import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ini-to-yml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'INI to YML (YAML) Converter Online Free — Config Tool | Techolyze',
  description:
    'Convert legacy .ini, .cfg, and .conf configuration files into structured YAML (.yml) documents locally in your browser with automatic type inference.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'INI to YML (YAML) Converter Online Free',
    description:
      'Parse INI [section] headers and dot-delimited keys into clean YAML in real time. Zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'INI to YML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INI to YML Converter Free | Techolyze',
    description: 'Convert INI files into clean YAML locally in your browser.',
  },
};

const faqs = [
  {
    question: 'How are INI [sections] and dot-notation keys converted to YAML?',
    answer:
      'Every [section] header becomes a top-level YAML key, and dot-separated keys inside a section (such as pool.max=20) expand into nested YAML objects cleanly.',
  },
  {
    question: 'Can I keep numbers and booleans as strings instead of native YAML types?',
    answer:
      'Yes. Uncheck Auto-Type Numbers & Booleans to keep every INI value as a literal YAML string.',
  },
  {
    question: 'Can I convert YAML back to INI?',
    answer:
      'Yes. Use our companion YML to INI Converter anytime.',
  },
  {
    question: 'Is my server config file uploaded?',
    answer:
      'No. All parsing and YAML serialization run strictly in your browser.',
  },
];

export default function IniToYmlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="INI to YML Converter"
        appDescription="Convert [section] INI configuration files into structured YAML locally in your browser."
        breadcrumbTitle="INI to YML Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="INI to YML Converter" />
      <ConfigConverterClient mode="ini-to-yml" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert INI to YAML"
        steps={[
          { title: 'Paste or Upload .INI', body: 'Paste your .ini, .cfg, or .conf content into the left editor or upload a file.' },
          { title: 'Choose Indentation & Typing', body: 'Pick 2 or 4 spaces and toggle automatic boolean/number coercion.' },
          { title: 'Inspect Live YAML Output', body: 'Sections and dot-notation keys expand into nested YAML instantaneously.' },
          { title: 'Copy or Download .YML', body: 'Copy the generated YAML or download converted-config.yml.' },
        ]}
        howItWorksTitle="Migrating Legacy INI Settings to Modern YAML"
        howItWorksParagraphs={[
          'INI files are common in PHP, systemd, MySQL, and Windows services, whereas modern Docker Compose, Ansible, and Kubernetes workflows standardize on YAML.',
          'Our parser strips ; and # comments, unquotes string literals, expands [section] blocks and dot-notation keys into nested JavaScript objects, and dumps clean YAML via js-yaml.',
        ]}
        exampleTitle="INI Input vs. YAML Output"
        inputExampleLabel="Input .INI"
        inputExampleCode={`[database]\nhost=127.0.0.1\nport=5432\npool.max=20`}
        outputExampleLabel="Generated .YML"
        outputExampleCode={`database:\n  host: 127.0.0.1\n  port: 5432\n  pool:\n    max: 20`}
        specTitle="Supported INI Syntax"
        specRows={[
          { field: '[Section]', spec: 'Top-level YAML key', notes: 'Supports nested [section.sub] notation.' },
          { field: 'Comments', spec: '; and # ignored', notes: 'Handles both full-line and inline comments.' },
          { field: 'Types', spec: 'true/false, numbers, strings', notes: 'Optional Auto-Type toggle.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Database passwords never leave your machine.' },
        ]}
        useCasesTitle="Common INI to YAML Use Cases"
        useCases={[
          'Migrating legacy PHP, Python ConfigParser, or Windows .ini configs to Ansible or Docker YAML.',
          'Structuring flat dot-delimited settings into readable hierarchical YAML.',
          'Reversing INI exports back into YAML for CI/CD pipelines.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Wrap values containing # or ; in quotes in your INI source so they are not treated as inline comments.',
          'Need to go the other way? Use YML to INI.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="ini-to-yml" />
    </>
  );
}
