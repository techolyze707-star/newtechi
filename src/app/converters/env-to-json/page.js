import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/env-to-json';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: '.ENV to JSON Converter Online Free (Next.js / Docker / Vercel) | Techolyze',
  description:
    'Convert .env environment variable files into clean JSON objects locally in your browser. Handles export prefixes, quoted values, and inline comments with zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: '.ENV to JSON Converter Online Free',
    description:
      'Transform dotenv (.env) secrets and environment files into formatted or minified JSON locally. Zero server uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'ENV to JSON Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '.ENV to JSON Converter Free | Techolyze',
    description: 'Convert .env files to JSON locally in your browser.',
  },
};

const faqs = [
  {
    question: 'Does it handle quoted strings, escaped newlines, and export prefixes?',
    answer:
      'Yes. Lines starting with export KEY=value, single-quoted strings, double-quoted strings with \\n escapes, and # comments are all parsed accurately.',
  },
  {
    question: 'Why are values kept as strings by default?',
    answer:
      'Environment variables in Node.js, Docker, and Vercel are always strings (so values like "0123" or "true" are preserved literally). If you want numbers and booleans typed, check Auto-Type Numbers & Booleans.',
  },
  {
    question: 'Can I minify JSON for AWS ECS or GitHub Actions secrets?',
    answer:
      'Yes. Select Minified JSON under Indentation to generate a compact single-line JSON object.',
  },
  {
    question: 'Are my API keys and database URLs safe?',
    answer:
      'Yes. Zero network calls are made—everything executes locally inside your browser.',
  },
];

export default function EnvToJsonPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName=".ENV to JSON Converter"
        appDescription="Convert .env environment files into clean JSON objects locally in your browser."
        breadcrumbTitle=".ENV to JSON Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle=".ENV to JSON Converter" />
      <ConfigConverterClient mode="env-to-json" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert .ENV to JSON"
        steps={[
          { title: 'Paste or Upload .ENV', body: 'Paste your .env / .env.local variables or upload the file directly.' },
          { title: 'Select Indentation & Type Mode', body: 'Choose 2-space, 4-space, or Minified JSON, and optionally enable Auto-Type.' },
          { title: 'Review JSON Output', body: 'Comments and export prefixes are stripped automatically.' },
          { title: 'Copy or Download .JSON', body: 'Copy the JSON payload for AWS Secrets Manager, Docker, or Vercel.' },
        ]}
        howItWorksTitle="Cleanly Turning Dotenv Files into JSON Payloads"
        howItWorksParagraphs={[
          'Cloud secret managers like AWS Secrets Manager, GCP Secret Manager, and Doppler often expect a single JSON object rather than line-based .env files.',
          'Our parser processes dotenv rules safely in browser memory—handling quotes, inline comments, and multi-line escapes without risking credential exposure to third-party servers.',
        ]}
        exampleTitle=".ENV Input vs. JSON Output"
        inputExampleLabel="Input .ENV"
        inputExampleCode={`NODE_ENV=production\nPORT=3000\nNEXT_PUBLIC_URL="https://techolyze.com"`}
        outputExampleLabel="Generated JSON"
        outputExampleCode={`{\n  "NODE_ENV": "production",\n  "PORT": "3000",\n  "NEXT_PUBLIC_URL": "https://techolyze.com"\n}`}
        specTitle="Dotenv Parsing Rules"
        specRows={[
          { field: 'export KEY=VAL', spec: 'Stripped cleanly', notes: 'Works with shell profile exports.' },
          { field: 'Quotes', spec: '"..." and \'...\'', notes: 'Unescapes \\n inside double quotes.' },
          { field: 'Formatting', spec: '2 spaces, 4 spaces, Minified', notes: 'Ready for AWS/GCP/Terraform.' },
          { field: 'Security', spec: 'Zero Uploads', notes: 'Safe for production JWTs and DB URLs.' },
        ]}
        useCasesTitle="Common .ENV to JSON Use Cases"
        useCases={[
          'Uploading Next.js or Node.js .env.production secrets into AWS Secrets Manager as JSON.',
          'Creating Firebase / Google Cloud Functions runtime environment JSON.',
          'Converting .env files into JSON before feeding them to CI scripts.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Need to turn a JSON config back into .env? Use our JSON to .ENV Converter.',
          'Deploying to Kubernetes? Try .ENV to YAML / K8s Secret.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="env-to-json" />
    </>
  );
}
