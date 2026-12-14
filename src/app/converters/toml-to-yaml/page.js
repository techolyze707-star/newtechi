import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/toml-to-yaml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'TOML to YAML Converter Online Free (Cargo / pyproject / Hugo) | Techolyze',
  description:
    'Convert TOML configuration files (Cargo.toml, pyproject.toml, Hugo) into clean YAML (.yml) locally in your browser using standards-compliant TOML 1.0 parsing.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'TOML to YAML Converter Online Free',
    description:
      'Transform TOML tables, inline objects, and arrays of tables into clean YAML in real time. Zero uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'TOML to YAML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOML to YAML Converter Free | Techolyze',
    description: 'Convert TOML to YAML locally in your browser.',
  },
};

const faqs = [
  {
    question: 'Does this support TOML 1.0 inline tables and [[array_of_tables]]?',
    answer:
      'Yes. Powered by smol-toml and js-yaml, nested [tables], inline tables ({ version = "1.0" }), dates, and [[arrays]] convert cleanly into indented YAML.',
  },
  {
    question: 'Can I convert YAML back to TOML?',
    answer:
      'Yes. Use our companion YAML to TOML Converter.',
  },
  {
    question: 'Is my Cargo.toml or Hugo config uploaded anywhere?',
    answer:
      'No. All parsing and serialization happen strictly in browser memory.',
  },
];

export default function TomlToYamlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="TOML to YAML Converter"
        appDescription="Convert TOML 1.0 configuration files into clean YAML locally in your browser."
        breadcrumbTitle="TOML to YAML Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="TOML to YAML Converter" />
      <ConfigConverterClient mode="toml-to-yaml" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert TOML to YAML"
        steps={[
          { title: 'Paste or Upload .TOML', body: 'Paste your Cargo.toml, pyproject.toml, or config.toml into the left editor.' },
          { title: 'Choose YAML Indentation', body: 'Pick 2-space or 4-space YAML formatting.' },
          { title: 'Verify Live YAML Output', body: 'Tables, arrays, and typed values convert immediately.' },
          { title: 'Copy or Download .YML', body: 'Copy to clipboard or download converted-config.yml.' },
        ]}
        howItWorksTitle="TOML 1.0 to YAML Translation"
        howItWorksParagraphs={[
          'TOML is standard across Rust (Cargo), Python (pyproject.toml), and Hugo static sites, while Kubernetes, GitHub Actions, and Docker Compose use YAML.',
          'Our converter parses strict TOML 1.0 syntax into an intermediate object tree and serializes clean, reference-free YAML locally in your browser.',
        ]}
        exampleTitle="TOML Input vs. YAML Output"
        inputExampleLabel="Input .TOML"
        inputExampleCode={`[package]\nname = "fast-parser"\nversion = "1.4.0"\n\n[dependencies]\ntokio = "1.38"`}
        outputExampleLabel="Generated .YML"
        outputExampleCode={`package:\n  name: fast-parser\n  version: 1.4.0\ndependencies:\n  tokio: '1.38'`}
        specTitle="Supported TOML 1.0 Features"
        specRows={[
          { field: '[Tables]', spec: 'Nested YAML mappings', notes: 'Supports dotted keys and inline tables.' },
          { field: '[[Array of Tables]]', spec: 'YAML sequence of objects', notes: 'Preserves order and nested properties.' },
          { field: 'Types', spec: 'Strings, Ints, Floats, Booleans, Dates', notes: 'Preserved accurately.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Zero server requests.' },
        ]}
        useCasesTitle="Common TOML to YAML Use Cases"
        useCases={[
          'Migrating Hugo config.toml sites to config.yaml.',
          'Inspecting Rust Cargo.toml or Python pyproject.toml metadata in YAML pipelines.',
          'Converting Cloudflare wrangler.toml or Fly.io fly.toml settings for CI tooling.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'TOML requires strings to be quoted ("...") and forbids trailing commas inside inline tables.',
          'Need the reverse conversion? Use YAML to TOML.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="toml-to-yaml" />
    </>
  );
}
