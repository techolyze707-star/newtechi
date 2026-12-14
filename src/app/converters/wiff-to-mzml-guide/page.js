import Link from 'next/link';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import { SuiteClusterLinks } from '@/components/converters/SuiteClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/wiff-to-mzml-guide';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'How to Convert WIFF to mzML Free (ProteoWizard MSConvert Guide) | Techolyze',
  description:
    'Step-by-step guide to converting AB Sciex .wiff and .wiff.scan files to .mzML using free ProteoWizard MSConvert (GUI & Docker CLI), plus online mzML to MGF and CSV tools.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'How to Convert WIFF to mzML Free (ProteoWizard MSConvert Guide)',
    description:
      'Learn why AB Sciex .wiff files need ProteoWizard vendor DLLs, how to convert .wiff to .mzML in 3 clicks, and how to extract MGF or CSV locally.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'article',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'WIFF to mzML ProteoWizard Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Convert WIFF to mzML Free | Techolyze',
    description: 'Free ProteoWizard MSConvert guide for AB Sciex .wiff to .mzML conversion.',
  },
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert AB Sciex .wiff to .mzML Using ProteoWizard MSConvert',
  description:
    'Free step-by-step instructions to convert proprietary AB Sciex .wiff + .wiff.scan files into open HUPO-PSI .mzML format with centroid peak picking.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Keep .wiff and .wiff.scan together',
      text: 'Ensure both your .wiff and matching .wiff.scan files reside in the same folder before opening MSConvert.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Install ProteoWizard MSConvert',
      text: 'Download ProteoWizard for Windows (or use the official chambm/pwiz-skyline-i-agree-to-the-vendor-licenses Docker image on Linux/macOS).',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Select mzML output and Vendor Peak Picking',
      text: 'Set Output Format to mzML, 64-bit precision, zlib compression, and add the Peak Picking filter with Vendor algorithm (msLevel 1-).',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Extract MGF or CSV in your browser',
      text: 'Once you have your .mzML file, use Techolyze browser tools (mzML to MGF or mzML to CSV) without uploading clinical data.',
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://techolyze.com/' },
    { '@type': 'ListItem', position: 2, name: 'Converters', item: 'https://techolyze.com/converters' },
    { '@type': 'ListItem', position: 3, name: 'WIFF to mzML Guide', item: pageUrl },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why can’t AB Sciex .wiff files be converted in a pure web browser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AB Sciex .wiff and .wiff.scan files use a proprietary binary format whose reader libraries are distributed exclusively as licensed Windows C++/.NET DLLs inside ProteoWizard and Analyst/SCIEX OS.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is my .wiff conversion missing spectra or failing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most .wiff datasets store profile/scan data in a companion .wiff.scan file. Moving the .wiff file without its .wiff.scan companion causes conversion errors.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I convert .wiff to .mzML on macOS or Linux?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. ProteoWizard provides an official Wine-wrapped Docker image (chambm/pwiz-skyline-i-agree-to-the-vendor-licenses) that runs msconvert.exe on Linux and macOS.',
      },
    },
  ],
};

export default function WiffToMzmlGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <ClusterBreadcrumb currentTitle="How to Convert WIFF to mzML" />

      <article className="g-px pb-12 pt-2">
        <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-sm md:p-10">
          <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
            Proteomics Workflow Guide
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            How to Convert AB Sciex WIFF to mzML (Free ProteoWizard Guide)
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
            Looking for an online <strong>.wiff to .mzML</strong> converter? Because AB Sciex{' '}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-yellow-300">.wiff</code> files rely on
            proprietary vendor DLLs, any trustworthy workflow uses free{' '}
            <strong>ProteoWizard MSConvert</strong> locally—and then uses our browser tools for{' '}
            <Link href="/converters/mzml-to-mgf" className="text-yellow-300 underline">
              mzML to MGF
            </Link>{' '}
            and{' '}
            <Link href="/converters/mzml-to-csv" className="text-yellow-300 underline">
              mzML to CSV
            </Link>{' '}
            downstream extraction.
          </p>

          <div className="mt-8 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm leading-relaxed text-amber-100">
            <p className="font-bold text-amber-300">Important: Always keep .wiff and .wiff.scan together</p>
            <p className="mt-1">
              AB Sciex instruments write metadata into <code className="font-mono">.wiff</code> and raw scan
              intensities into a companion <code className="font-mono">.wiff.scan</code> file. Never separate
              those two files before running MSConvert.
            </p>
          </div>

          <h2 className="mt-10 text-2xl font-extrabold text-white">
            Method 1: Windows GUI (ProteoWizard MSConvert)
          </h2>
          <ol className="mt-4 list-inside list-decimal space-y-3 text-sm leading-7 text-zinc-200 md:text-base">
            <li>
              Download and install <strong>ProteoWizard</strong> (includes <em>MSConvertGUI</em>) from the
              official ProteoWizard website.
            </li>
            <li>
              Open <strong>MSConvert</strong>, click <strong>Browse</strong>, and select your{' '}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs">.wiff</code> file.
            </li>
            <li>
              Under <strong>Options</strong>: set Output format to <code className="font-mono">mzML</code>,
              Binary encoding precision to <code className="font-mono">64-bit</code>, and check{' '}
              <strong>Use zlib compression</strong>.
            </li>
            <li>
              Under <strong>Filters</strong>: select <strong>Peak Picking</strong>, choose{' '}
              <strong>Vendor</strong> (preferred), set MS Levels to <code className="font-mono">1-</code>, and
              click <strong>Add</strong> so it sits at the top of the filter list.
            </li>
            <li>
              Click <strong>Start</strong> to generate your open <code className="font-mono">.mzML</code> file.
            </li>
          </ol>

          <h2 className="mt-10 text-2xl font-extrabold text-white">
            Method 2: Command Line / Docker (Windows, macOS &amp; Linux)
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-300 md:text-base">
            For batch automation or non-Windows workstations, run MSConvert via CLI or Docker:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-zinc-700 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100">
{`# Windows CLI (ProteoWizard installed)
msconvert.exe sample.wiff --mzML --64 --zlib --filter "peakPicking vendor msLevel=1-" -o ./mzml_out

# macOS / Linux via Official ProteoWizard Docker Image
docker run --rm -e WINEDEBUG=-all -v "$PWD:/data" \\
  chambm/pwiz-skyline-i-agree-to-the-vendor-licenses \\
  wine msconvert /data/sample.wiff --mzML --64 --zlib --filter "peakPicking vendor msLevel=1-" -o /data/mzml_out`}
          </pre>

          <h2 className="mt-10 text-2xl font-extrabold text-white">
            Next Steps: Convert Your .mzML in Your Browser (Zero Uploads)
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-300 md:text-base">
            Once you have an open <code className="font-mono">.mzML</code> file, use our privacy-first
            browser converters—nothing leaves your lab computer:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <Link
              href="/converters/mzml-to-mgf"
              className="rounded-xl border border-zinc-700 bg-zinc-900/90 p-4 transition hover:border-yellow-400"
            >
              <p className="text-sm font-bold text-white">mzML to MGF Converter &rarr;</p>
              <p className="mt-1 text-xs text-zinc-400">
                Extract centroid MS2 spectra into Mascot .mgf for peptide search.
              </p>
            </Link>
            <Link
              href="/converters/mzml-to-csv"
              className="rounded-xl border border-zinc-700 bg-zinc-900/90 p-4 transition hover:border-yellow-400"
            >
              <p className="text-sm font-bold text-white">mzML to CSV Converter &rarr;</p>
              <p className="mt-1 text-xs text-zinc-400">
                Export m/z peak lists or Base Peak / TIC summaries for Excel, R &amp; Python.
              </p>
            </Link>
            <Link
              href="/converters/mgf-to-mzml"
              className="rounded-xl border border-zinc-700 bg-zinc-900/90 p-4 transition hover:border-yellow-400"
            >
              <p className="text-sm font-bold text-white">MGF to mzML Converter &rarr;</p>
              <p className="mt-1 text-xs text-zinc-400">
                Package Mascot .mgf peak lists back into HUPO-PSI mzML XML.
              </p>
            </Link>
          </div>
        </div>
      </article>

      <SuiteClusterLinks suiteKey="proteomics" currentSlug="wiff-to-mzml-guide" />
    </>
  );
}
