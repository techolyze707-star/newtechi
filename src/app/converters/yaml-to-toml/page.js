import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/yaml-to-toml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'YAML to TOML Converter Online Free (YML to TOML) | Techolyze',
  description:
    'Convert YAML (.yml / .yaml) configurations into valid TOML 1.0 tables and arrays locally in your browser. Zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'YAML to TOML Converter Online Free',
    description:
      'Transform YAML objects and lists into clean TOML 1.0 syntax in real time inside your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'YAML to TOML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YAML to TOML Converter Free | Techolyze',
    description: 'Convert YAML to TOML locally in your browser.',
  },
};

const faqs = [
  {
    question: 'Why does TOML reject null values from YAML?',
    answer:
      'The TOML 1.0 specification does not have a null data type—keys must have concrete values (strings, numbers, booleans, dates, arrays, or tables). Remove or replace null keys with empty strings if you see a TOML serialization error.',
  },
  {
    question: 'Does it support arrays of objects ([[section]])?',
    answer:
      'Yes. YAML lists of mappings convert into standard TOML [[array_of_tables]] blocks automatically.',
  },
  {
    question: 'Can I convert TOML back to YAML?',
    answer:
      'Yes. Use our companion TOML to YAML Converter.',
  },
  {
    question: 'Is my config data uploaded?',
    answer:
      'No. Conversion runs strictly locally in your browser.',
  },
];

export default function YamlToTomlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="YAML to TOML Converter"
        appDescription="Convert YAML configuration files into valid TOML 1.0 syntax locally in your browser."
        breadcrumbTitle="YAML to TOML Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="YAML to TOML Converter" />
      <ConfigConverterClient mode="yaml-to-toml" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert YAML to TOML"
        steps={[
          { title: 'Paste or Upload .YML / .YAML', body: 'Paste your YAML document into the left editor.' },
          { title: 'Live TOML Compilation', body: 'js-yaml and smol-toml validate syntax and emit clean [table] blocks immediately.' },
          { title: 'Check Diagnostics', body: 'Any invalid YAML indentation or unsupported null value is highlighted instantly.' },
          { title: 'Copy or Download .TOML', body: 'Copy the TOML output or save converted-config.toml.' },
        ]}
        howItWorksTitle="Converting Hierarchical YAML to TOML 1.0"
        howItWorksParagraphs={[
          'When adopting Hugo, Rust tools, or Python pyproject.toml workflows, migrating existing YAML configs into TOML saves tedious hand-editing of brackets and quotes.',
          'Our tool parses YAML safely in browser memory and emits clean TOML 1.0 [sections] and key-value assignments with zero server uploads.',
        ]}
        exampleTitle="YAML Input vs. TOML Output"
        inputExampleLabel="Input .YML"
        inputExampleCode={`server:\n  host: 0.0.0.0\n  port: 8080\n  workers: 4`}
        outputExampleLabel="Generated .TOML"
        outputExampleCode={`[server]\nhost = "0.0.0.0"\nport = 8080\nworkers = 4`}
        specTitle="YAML-to-TOML Mapping"
        specRows={[
          { field: 'Mappings', spec: '[table] sections', notes: 'Nested objects emit [parent.child] headers.' },
          { field: 'Lists of Objects', spec: '[[array]] tables', notes: 'Standards-compliant TOML 1.0 syntax.' },
          { field: 'Scalars', spec: 'Strings, Ints, Floats, Booleans, Dates', notes: 'Top-level YAML must be an object/mapping.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Zero uploads.' },
        ]}
        useCasesTitle="Common YAML to TOML Use Cases"
        useCases={[
          'Migrating Hugo config.yaml to config.toml.',
          'Converting application YAML settings into Rust or Go Viper TOML configs.',
          'Preparing Streamlit .streamlit/config.toml files from YAML.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If your YAML has keys with null values, replace null with "" or omit them before converting to TOML.',
          'Need the reverse direction? Use TOML to YAML.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="yaml-to-toml" />
    </>
  );
}
