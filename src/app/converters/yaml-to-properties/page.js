import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/yaml-to-properties';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'YAML to Properties Converter Online Free (application.yml to .properties) | Techolyze',
  description:
    'Convert Spring Boot application.yml and nested YAML files into flat dot-delimited .properties files locally in your browser. Zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'YAML to Properties Converter Online Free',
    description:
      'Flatten Spring Boot application.yml into dot-separated Java .properties lines locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'YAML to Properties Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YAML to Properties Converter Free | Techolyze',
    description: 'Flatten application.yml to Java .properties locally.',
  },
};

const faqs = [
  {
    question: 'How are YAML lists flattened into Java .properties?',
    answer:
      'Lists of objects convert to indexed Spring Boot syntax (such as servers[0].host=api1), while simple scalar lists serialize as comma-separated values.',
  },
  {
    question: 'Can I convert the .properties file back to YAML?',
    answer:
      'Yes. Use our companion Properties to YAML Converter.',
  },
  {
    question: 'Is my Spring Boot configuration uploaded?',
    answer:
      'No. All YAML parsing and flattening run strictly inside your browser.',
  },
];

export default function YamlToPropertiesPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="YAML to Properties Converter"
        appDescription="Flatten nested YAML and Spring Boot application.yml files into dot-delimited Java .properties files locally."
        breadcrumbTitle="YAML to Properties Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="YAML to Properties Converter" />
      <ConfigConverterClient mode="yaml-to-properties" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert YAML to .properties"
        steps={[
          { title: 'Paste or Upload application.yml', body: 'Paste your nested YAML file into the left editor.' },
          { title: 'Automatic Prefix Flattening', body: 'Every nested mapping becomes a dot-separated key=value line.' },
          { title: 'Verify Indexed Arrays', body: 'Lists of objects emit Spring Boot [0], [1] property paths.' },
          { title: 'Copy or Download .properties', body: 'Copy the output or save application.properties.' },
        ]}
        howItWorksTitle="Flattening YAML Trees for Java & Spring Boot"
        howItWorksParagraphs={[
          'Some Java libraries, Maven filters, and legacy Spring configurations require flat key=value .properties files rather than YAML.',
          'Our converter parses YAML via js-yaml and recursively emits dot-delimited keys and indexed array paths locally in browser memory.',
        ]}
        exampleTitle="application.yml vs. .properties Output"
        inputExampleLabel="Input application.yml"
        inputExampleCode={`spring:\n  application:\n    name: orders-service\nserver:\n  port: 8080`}
        outputExampleLabel="Generated application.properties"
        outputExampleCode={`spring.application.name=orders-service\nserver.port=8080`}
        specTitle="YAML-to-Properties Features"
        specRows={[
          { field: 'Nested Objects', spec: 'Dot-separated keys', notes: 'Unlimited nesting depth supported.' },
          { field: 'Object Lists', spec: 'prefix[0].field=value', notes: 'Compatible with Spring Boot @ConfigurationProperties.' },
          { field: 'Primitive Lists', spec: 'Comma-separated', notes: 'e.g., profiles=dev,staging.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Zero uploads.' },
        ]}
        useCasesTitle="Common YAML to Properties Use Cases"
        useCases={[
          'Converting application.yml into .properties for tools or Maven plugins that lack YAML support.',
          'Comparing environment overrides line-by-line in git diff or spreadsheets.',
          'Feeding flattened Spring properties into CLI flags or JVM system properties.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Multi-document YAML files separated by --- should be converted one document at a time.',
          'Need to go from .properties back to YAML? Use Properties to YAML.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="yaml-to-properties" />
    </>
  );
}
