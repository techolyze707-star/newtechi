import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/properties-to-yaml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Spring Boot Properties to YAML Converter Online Free | Techolyze',
  description:
    'Convert Java and Spring Boot application.properties (dot paths and indexed arrays like servers[0].host) into clean application.yml locally in your browser.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Properties to YAML Converter Online Free (Spring Boot)',
    description:
      'Transform application.properties files into nested application.yml with indexed array support. 100% client-side.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Properties to YAML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties to YAML Converter Free | Techolyze',
    description: 'Convert Spring Boot application.properties to application.yml locally.',
  },
};

const faqs = [
  {
    question: 'Does this support Spring Boot indexed arrays like servers[0].host?',
    answer:
      'Yes! Dot-separated paths and bracketed array indices (such as servers[0].host=api1 and servers[1].host=api2) are automatically reconstructed into clean YAML lists.',
  },
  {
    question: 'Are multi-line backslash (\\) continuations and colon (:) separators supported?',
    answer:
      'Yes. Both key=value and key: value syntax, # or ! comments, and trailing backslash line continuations are parsed accurately.',
  },
  {
    question: 'Can I convert application.yml back to .properties?',
    answer:
      'Yes. Use our companion YAML to Properties Converter.',
  },
  {
    question: 'Are database passwords and Spring secrets kept private?',
    answer:
      'Yes. All parsing runs strictly inside your browser.',
  },
];

export default function PropertiesToYamlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Properties to YAML Converter"
        appDescription="Convert Java and Spring Boot application.properties into nested application.yml locally in your browser."
        breadcrumbTitle="Properties to YAML Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="Properties to YAML Converter" />
      <ConfigConverterClient mode="properties-to-yaml" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert .properties to application.yml"
        steps={[
          { title: 'Paste or Upload .properties', body: 'Paste your Java or Spring Boot application.properties file into the left editor.' },
          { title: 'Set Indentation & Typing', body: 'Choose 2 or 4 spaces and toggle automatic boolean/number typing.' },
          { title: 'Verify Nested YAML Tree', body: 'Repetitive prefixes like spring.datasource.* collapse into clean hierarchical YAML.' },
          { title: 'Copy or Download application.yml', body: 'Copy the YAML or download application.yml directly.' },
        ]}
        howItWorksTitle="Why Spring Boot Teams Migrate .properties to YAML"
        howItWorksParagraphs={[
          'Flat .properties files repeat long prefixes like spring.datasource.hikari.* on every single line. Switching to application.yml eliminates prefix duplication, improves readability, and supports native YAML lists.',
          'Our parser handles Java .properties line continuations, colon or equals delimiters, comments, and Spring Boot bracketed list notation (servers[0].host) locally in your browser.',
        ]}
        exampleTitle="Spring Boot .properties vs. application.yml"
        inputExampleLabel="Input application.properties"
        inputExampleCode={`spring.application.name=orders-service\nserver.port=8080\nservers[0].host=api-east.internal\nservers[1].host=api-west.internal`}
        outputExampleLabel="Generated application.yml"
        outputExampleCode={`spring:\n  application:\n    name: orders-service\nserver:\n  port: 8080\nservers:\n  - host: api-east.internal\n  - host: api-west.internal`}
        specTitle="Supported .properties Features"
        specRows={[
          { field: 'Dot Paths', spec: 'a.b.c=val -> nested YAML', notes: 'Collapses shared prefixes automatically.' },
          { field: 'Indexed Lists', spec: 'items[0].name -> YAML array', notes: 'Full Spring Boot relaxed-binding list support.' },
          { field: 'Separators & Escapes', spec: '= or :, trailing \\ continuation', notes: 'Ignores # and ! comments.' },
          { field: 'Privacy', spec: 'Zero Server Upload', notes: 'Safe for JDBC credentials and API keys.' },
        ]}
        useCasesTitle="Common Properties to YAML Use Cases"
        useCases={[
          'Modernizing Spring Boot 2/3 microservices from application.properties to application.yml.',
          'Grouping Kafka, Redis, and HikariCP settings cleanly.',
          'Preparing readable Helm / ConfigMap overrides from legacy Java properties.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If a literal string like "08080" needs to keep its leading zero, uncheck Auto-Type Numbers & Booleans.',
          'Need to flatten YAML back to .properties? Use YAML to Properties.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="properties-to-yaml" />
    </>
  );
}
