import ConfigConverterClient from '@/components/converters/ConfigConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/dotenv-to-yaml';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: '.ENV to YAML & Kubernetes Secret / ConfigMap Converter Free | Techolyze',
  description:
    'Convert .env files into Plain YAML, Kubernetes ConfigMap manifests, or Base64-encoded Kubernetes Secret YAML locally in your browser. Zero uploads.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: '.ENV to YAML & Kubernetes Secret / ConfigMap Converter',
    description:
      'Turn .env secrets into Kubernetes ConfigMap or UTF-8 Base64 Secret YAML manifests safely inside your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Dotenv to YAML Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '.ENV to YAML & K8s Secret Converter | Techolyze',
    description: 'Convert .env to Kubernetes ConfigMap, Base64 Secret, or Plain YAML locally.',
  },
};

const faqs = [
  {
    question: 'Does Kubernetes Secret mode encode values in UTF-8 Base64 automatically?',
    answer:
      'Yes. When Target YAML Format is set to Kubernetes Secret (Base64), every key under data: is UTF-8 encoded into Base64 and wrapped in a valid apiVersion: v1 / kind: Secret / type: Opaque manifest.',
  },
  {
    question: 'Is it safe to paste production .env secrets here?',
    answer:
      'Yes. Base64 encoding and YAML generation happen 100% locally in your browser—your API keys and database URLs never leave your device.',
  },
  {
    question: 'Can I customize the Kubernetes metadata.name and namespace?',
    answer:
      'Yes. Use the Resource Name and Namespace inputs to match your cluster deployment.',
  },
  {
    question: 'Can I convert .env to JSON instead?',
    answer:
      'Yes. Use our .ENV to JSON Converter for AWS Secrets Manager or Docker JSON workflows.',
  },
];

export default function DotenvToYamlPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName=".ENV to YAML / Kubernetes Secret Converter"
        appDescription="Convert .env files into Plain YAML, Kubernetes ConfigMap, or Base64-encoded Kubernetes Secret YAML locally in your browser."
        breadcrumbTitle=".ENV to YAML Converter"
        faqs={faqs}
      />
      <ClusterBreadcrumb currentTitle=".ENV to YAML Converter" />
      <ConfigConverterClient mode="dotenv-to-yaml" />
      <BinaryGuideLayout
        quickStartTitle="How to Convert .ENV to Kubernetes YAML"
        steps={[
          { title: 'Paste or Upload .ENV', body: 'Paste your .env file containing app variables or secrets.' },
          { title: 'Choose Target YAML Mode', body: 'Select Kubernetes ConfigMap, Kubernetes Secret (Base64), or Plain Key-Value YAML.' },
          { title: 'Set Resource Name & Namespace', body: 'Customize metadata.name and metadata.namespace for your cluster.' },
          { title: 'Apply or Download YAML', body: 'Copy the manifest or download config-manifest.yml ready for `kubectl apply -f`.' },
        ]}
        howItWorksTitle="Safely Generating Kubernetes ConfigMaps & Secrets Offline"
        howItWorksParagraphs={[
          'Manually running base64 in a terminal for 25 environment variables—and stripping trailing newlines correctly—is slow and error-prone. Uploading production .env secrets to a random web server is a security risk.',
          'This tool parses your .env file locally in JavaScript, UTF-8 Base64-encodes values without trailing newlines when Secret mode is chosen, and outputs clean Kubernetes or Helm-ready YAML entirely offline.',
        ]}
        exampleTitle=".ENV Input vs. Kubernetes Secret YAML"
        inputExampleLabel="Input .ENV"
        inputExampleCode={`APP_ENV=production\nLOG_LEVEL=info`}
        outputExampleLabel="Generated Kubernetes Secret YAML"
        outputExampleCode={`apiVersion: v1\nkind: Secret\nmetadata:\n  name: app-config\n  namespace: default\ntype: Opaque\ndata:\n  APP_ENV: cHJvZHVjdGlvbg==\n  LOG_LEVEL: aW5mbw==`}
        specTitle="Supported YAML Output Modes"
        specRows={[
          { field: 'Kubernetes ConfigMap', spec: 'apiVersion: v1, kind: ConfigMap', notes: 'Stores non-sensitive string variables under data:.' },
          { field: 'Kubernetes Secret', spec: 'kind: Secret, type: Opaque', notes: 'UTF-8 Base64-encodes every value cleanly without trailing \\n.' },
          { field: 'Plain YAML', spec: 'Top-level key: value', notes: 'Ideal for Helm values.yaml or GitHub Actions.' },
          { field: 'Privacy', spec: 'Zero Network Requests', notes: 'Safe for production credentials.' },
        ]}
        useCasesTitle="Common .ENV to YAML Use Cases"
        useCases={[
          'Bootstrapping Kubernetes ConfigMaps and Secrets directly from local .env.production files.',
          'Preparing Helm chart values.yaml env blocks from Next.js or Node.js .env files.',
          'Converting Docker Compose .env files into GitHub Actions or GitLab CI YAML variables.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Remember that Kubernetes Secrets are Base64-encoded (not encrypted)—store generated manifests in SealedSecrets, SOPS, or your secret manager rather than committing raw secrets to git.',
          'Need JSON output instead? Use .ENV to JSON.',
        ]}
        faqs={faqs}
      />
      <SuiteClusterLinks suiteKey="config" currentSlug="dotenv-to-yaml" />
    </>
  );
}
