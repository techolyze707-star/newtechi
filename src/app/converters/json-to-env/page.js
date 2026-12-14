import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/json-to-env';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'JSON to .ENV Converter Online Free (Flatten JSON to Dotenv) | Techolyze',
  description:
    'Convert JSON config objects into uppercase KEY=VALUE .env files or shell export commands locally in your browser. Zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'JSON to .ENV Converter Online Free',
    description:
      'Flatten nested JSON configs into clean .env or export KEY=VALUE shell lines locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'JSON to ENV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON to .ENV Converter Free | Techolyze',
    description: 'Flatten JSON configuration objects into .env files locally.',
  },
};

const faqs = [
  {
    question: 'How are nested JSON objects flattened into .env keys?',
    answer:
      'Nested keys are joined with underscores—for example, { "database": { "host": "db.internal" } } becomes DATABASE_HOST=db.internal when UPPERCASE_KEYS is checked.',
  },
  {
    question: 'Can I generate shell `export KEY=VALUE` lines for bash or zsh?',
    answer:
      'Yes. Enable the Prefix with `export ` checkbox to output ready-to-source shell commands.',
  },
  {
    question: 'How are arrays and strings with spaces handled?',
    answer:
      'Primitive arrays are joined by commas, and any value containing spaces, #, or newlines is automatically double-quoted and escaped.',
  },
  {
    question: 'Are my JSON secrets kept private?',
    answer:
      'Yes. Conversion happens completely inside your browser.',
  },
];

export default function JsonToEnvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="JSON to .ENV Converter"
        appDescription="Flatten JSON configuration objects into KEY=VALUE .env or shell export lines locally in your browser."
        breadcrumbTitle="JSON to .ENV Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle="JSON to .ENV Converter" />
      <ConfigConverterClient mode="json-to-env" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert JSON to .ENV"
        steps={[
          { title: 'Paste or Upload JSON', body: 'Paste any valid JSON object (flat or nested) into the left editor.' },
          { title: 'Choose Key & Export Style', body: 'Toggle UPPERCASE_KEYS and optional `export ` shell prefix.' },
          { title: 'Inspect Live .ENV Lines', body: 'Nested keys flatten into underscore-delimited environment variables instantly.' },
          { title: 'Copy or Download .ENV', body: 'Copy directly into your .env.local file or download converted.env.' },
        ]}
        howItWorksTitle="Flattening JSON Configs for Docker, Next.js & CI"
        howItWorksParagraphs={[
          'Exporting secrets from AWS Secrets Manager, Terraform outputs, or Vercel APIs gives you JSON, while local Next.js and Docker Compose development runs on .env files.',
          'Our converter recursively walks nested JSON objects, joins key paths with underscores, quotes special characters safely, and outputs clean dotenv lines locally.',
        ]}
        exampleTitle="JSON Input vs. .ENV Output"
        inputExampleLabel="Input JSON"
        inputExampleCode={`{\n  "port": 3000,\n  "database": { "host": "db.internal", "port": 5432 }\n}`}
        outputExampleLabel="Generated .ENV"
        outputExampleCode={`PORT=3000\nDATABASE_HOST=db.internal\nDATABASE_PORT=5432`}
        specTitle="JSON-to-ENV Conversion Rules"
        specRows={[
          { field: 'Nested Objects', spec: 'parent.child -> PARENT_CHILD', notes: 'Optional UPPERCASE_KEYS toggle.' },
          { field: 'Arrays', spec: 'Comma-joined or JSON', notes: 'Automatically quoted if spaces are present.' },
          { field: 'Shell Export', spec: 'export KEY=VAL', notes: 'Optional toggle for `source .env` workflows.' },
          { field: 'Privacy', spec: 'Client-Side Only', notes: 'Safe for production API keys.' },
        ]}
        useCasesTitle="Common JSON to .ENV Use Cases"
        useCases={[
          'Turning AWS Secrets Manager JSON exports into local .env.local files.',
          'Converting Terraform or Pulumi JSON outputs into Docker Compose environment files.',
          'Generating bash `export` scripts for CI/CD runners.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Ensure the top-level JSON is an object ({ ... }) rather than an array.',
          'Need to go the reverse direction? Use .ENV to JSON.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="json-to-env" />
    </>
  );
}
