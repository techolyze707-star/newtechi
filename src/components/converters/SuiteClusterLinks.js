import Link from 'next/link';

export const CONVERTER_SUITES = {
  nepali: {
    kicker: 'Nepali Font, Unicode & Date Suite',
    heading: 'Related Nepali Font & Date Converters',
    tools: [
      {
        slug: 'preeti-to-unicode',
        href: '/converters/preeti-to-unicode',
        title: 'Preeti to Unicode Converter',
        shortDesc: 'Convert legacy Preeti font text into standard Nepali Devanagari Unicode.',
        badge: 'Nepali Font',
        reverseSlug: 'unicode-to-preeti',
      },
      {
        slug: 'unicode-to-preeti',
        href: '/converters/unicode-to-preeti',
        title: 'Unicode to Preeti Converter',
        shortDesc: 'Convert Nepali Devanagari Unicode text into legacy Preeti font encoding.',
        badge: 'Nepali Font',
        reverseSlug: 'preeti-to-unicode',
      },
      {
        slug: 'romanized-to-unicode',
        href: '/converters/romanized-to-unicode',
        title: 'Romanized to Nepali Unicode',
        shortDesc: 'Type English phonetics (namaste, nepal) and get instant Nepali Unicode.',
        badge: 'Phonetic Typing',
        reverseSlug: 'romanized-to-preeti',
      },
      {
        slug: 'romanized-to-preeti',
        href: '/converters/romanized-to-preeti',
        title: 'Romanized to Preeti Converter',
        shortDesc: 'Type Nepali phonetically in English and copy Preeti font output immediately.',
        badge: 'Phonetic Typing',
        reverseSlug: 'romanized-to-unicode',
      },
      {
        slug: 'kantipur-to-unicode',
        href: '/converters/kantipur-to-unicode',
        title: 'Kantipur to Unicode Converter',
        shortDesc: 'Convert legacy Kantipur newspaper/office font text into Nepali Unicode.',
        badge: 'Legacy Font',
        reverseSlug: 'unicode-to-kantipur',
      },
      {
        slug: 'unicode-to-kantipur',
        href: '/converters/unicode-to-kantipur',
        title: 'Unicode to Kantipur Converter',
        shortDesc: 'Convert Nepali Unicode text into Kantipur font encoding for legacy layouts.',
        badge: 'Legacy Font',
        reverseSlug: 'kantipur-to-unicode',
      },
      {
        slug: 'fontasy-himali-to-unicode',
        href: '/converters/fontasy-himali-to-unicode',
        title: 'Fontasy Himali to Unicode',
        shortDesc: 'Decode Fontasy Himali TT legacy Nepali documents into clean Unicode text.',
        badge: 'Legacy Font',
        reverseSlug: 'unicode-to-preeti',
      },
      {
        slug: 'nepali-date-converter',
        href: '/converters/nepali-date-converter',
        title: 'Nepali Date Converter (BS ↔ AD)',
        shortDesc: 'Convert Bikram Sambat (BS) and Gregorian (AD) dates accurately (2000–2099 BS).',
        badge: 'Calendar / Date',
        reverseSlug: 'romanized-to-unicode',
      },
    ],
  },

  accounting: {
    kicker: 'QuickBooks, Banking & Accounting Suite',
    heading: 'Related QuickBooks & Bank Statement Converters',
    tools: [
      {
        slug: 'csv-to-qbo',
        href: '/converters/csv-to-qbo',
        title: 'CSV & Excel to QBO Converter',
        shortDesc: 'Convert bank CSV/Excel statements into QuickBooks Web Connect (.qbo) files.',
        badge: 'QuickBooks Online',
        reverseSlug: 'qbo-to-csv',
      },
      {
        slug: 'qbo-to-csv',
        href: '/converters/qbo-to-csv',
        title: 'QBO to CSV & Excel Converter',
        shortDesc: 'Extract QuickBooks .qbo bank transactions into CSV or Excel spreadsheets.',
        badge: 'QuickBooks / Excel',
        reverseSlug: 'csv-to-qbo',
      },
      {
        slug: 'qbo-to-iif',
        href: '/converters/qbo-to-iif',
        title: 'QBO to IIF Converter',
        shortDesc: 'Convert QuickBooks Web Connect (.qbo) statements into Desktop .iif files.',
        badge: 'QuickBooks Desktop',
        reverseSlug: 'qbo-to-csv',
      },
      {
        slug: 'iif-to-csv',
        href: '/converters/iif-to-csv',
        title: 'IIF to CSV & Excel Converter',
        shortDesc: 'Parse QuickBooks Desktop .iif tables (TRNS, CUST, VEND, ACCNT) into CSV/XLSX.',
        badge: 'QuickBooks Desktop',
        reverseSlug: 'csv-to-iif',
      },
      {
        slug: 'csv-to-iif',
        href: '/converters/csv-to-iif',
        title: 'CSV & Excel to IIF Converter',
        shortDesc: 'Build balanced double-entry QuickBooks Desktop .iif files from CSV or Excel.',
        badge: 'QuickBooks Desktop',
        reverseSlug: 'iif-to-csv',
      },
      {
        slug: 'ofx-to-csv',
        href: '/converters/ofx-to-csv',
        title: 'OFX to CSV & Excel Converter',
        shortDesc: 'Convert Open Financial Exchange (.ofx) bank & credit card files to CSV/XLSX.',
        badge: 'Bank Statement',
        reverseSlug: 'csv-to-qbo',
      },
      {
        slug: 'qfx-to-csv',
        href: '/converters/qfx-to-csv',
        title: 'QFX to CSV & Excel Converter',
        shortDesc: 'Convert Quicken Web Connect (.qfx) files into clean CSV or Excel tables.',
        badge: 'Quicken / Excel',
        reverseSlug: 'csv-to-qbo',
      },
      {
        slug: 'mt940-to-csv',
        href: '/converters/mt940-to-csv',
        title: 'SWIFT MT940 to CSV & Excel',
        shortDesc: 'Parse European/international SWIFT MT940 (.sta/.mt940) statements into CSV/XLSX.',
        badge: 'SWIFT / IBAN',
        reverseSlug: 'qbo-to-csv',
      },
    ],
  },

  config: {
    kicker: 'Developer Config & Format Suite',
    heading: 'Related Config & DevOps Format Converters',
    tools: [
      {
        slug: 'yml-to-ini',
        href: '/converters/yml-to-ini',
        title: 'YML to INI Converter',
        shortDesc: 'Flatten YAML configurations into standard [section] INI files locally.',
        badge: 'YAML / INI',
        reverseSlug: 'ini-to-yml',
      },
      {
        slug: 'ini-to-yml',
        href: '/converters/ini-to-yml',
        title: 'INI to YML Converter',
        shortDesc: 'Parse [section] INI files and dot-keys into structured YAML documents.',
        badge: 'INI / YAML',
        reverseSlug: 'yml-to-ini',
      },
      {
        slug: 'env-to-json',
        href: '/converters/env-to-json',
        title: '.ENV to JSON Converter',
        shortDesc: 'Convert .env environment files into clean JSON with optional type coercion.',
        badge: 'Next.js / Docker',
        reverseSlug: 'json-to-env',
      },
      {
        slug: 'json-to-env',
        href: '/converters/json-to-env',
        title: 'JSON to .ENV Converter',
        shortDesc: 'Flatten nested JSON objects into KEY=VALUE .env or shell export lines.',
        badge: 'Next.js / Docker',
        reverseSlug: 'env-to-json',
      },
      {
        slug: 'toml-to-yaml',
        href: '/converters/toml-to-yaml',
        title: 'TOML to YAML Converter',
        shortDesc: 'Convert Cargo.toml, pyproject.toml, or Hugo configs into clean YAML.',
        badge: 'Rust / Python',
        reverseSlug: 'yaml-to-toml',
      },
      {
        slug: 'yaml-to-toml',
        href: '/converters/yaml-to-toml',
        title: 'YAML to TOML Converter',
        shortDesc: 'Transform YAML manifests into valid TOML tables and arrays of tables.',
        badge: 'Rust / Python',
        reverseSlug: 'toml-to-yaml',
      },
      {
        slug: 'properties-to-yaml',
        href: '/converters/properties-to-yaml',
        title: 'Properties to YAML Converter',
        shortDesc: 'Convert Java & Spring Boot application.properties into nested application.yml.',
        badge: 'Spring Boot / Java',
        reverseSlug: 'yaml-to-properties',
      },
      {
        slug: 'yaml-to-properties',
        href: '/converters/yaml-to-properties',
        title: 'YAML to Properties Converter',
        shortDesc: 'Flatten Spring Boot application.yml trees into dot-separated .properties.',
        badge: 'Spring Boot / Java',
        reverseSlug: 'properties-to-yaml',
      },
      {
        slug: 'dotenv-to-yaml',
        href: '/converters/dotenv-to-yaml',
        title: '.ENV to YAML / K8s Secret',
        shortDesc: 'Convert .env files into Plain YAML, Kubernetes ConfigMap, or Base64 Secret YAML.',
        badge: 'Kubernetes / Helm',
        reverseSlug: 'env-to-json',
      },
    ],
  },

  proteomics: {
    kicker: 'Mass Spectrometry & Proteomics Suite',
    heading: 'Related Mass Spectrometry Converters & Guides',
    tools: [
      {
        slug: 'mgf-to-mzml',
        href: '/converters/mgf-to-mzml',
        title: 'MGF to mzML Converter',
        shortDesc: 'Encode Mascot Generic Format (.mgf) peak lists into HUPO-PSI mzML XML.',
        badge: 'Proteomics',
        reverseSlug: 'mzml-to-mgf',
      },
      {
        slug: 'mzml-to-mgf',
        href: '/converters/mzml-to-mgf',
        title: 'mzML to MGF Converter',
        shortDesc: 'Extract MS/MS spectra from mzML (32/64-bit, zlib) into plain-text .mgf.',
        badge: 'Proteomics',
        reverseSlug: 'mgf-to-mzml',
      },
      {
        slug: 'mzml-to-csv',
        href: '/converters/mzml-to-csv',
        title: 'mzML to CSV Converter',
        shortDesc: 'Export mzML peak lists or spectrum summaries into CSV for Excel, R & Python.',
        badge: 'LC-MS / Data',
        reverseSlug: 'mgf-to-mzml',
      },
      {
        slug: 'mgf-to-csv',
        href: '/converters/mgf-to-csv',
        title: 'MGF to CSV Converter',
        shortDesc: 'Convert .mgf MS/MS ion peaks and precursor metadata into CSV tables.',
        badge: 'LC-MS / Data',
        reverseSlug: 'mgf-to-mzml',
      },
      {
        slug: 'mzxml-to-mgf',
        href: '/converters/mzxml-to-mgf',
        title: 'mzXML to MGF Converter',
        shortDesc: 'Decode legacy big-endian mzXML scans (with zlib) into Mascot .mgf.',
        badge: 'Legacy MS XML',
        reverseSlug: 'mzml-to-mgf',
      },
      {
        slug: 'wiff-to-mzml-guide',
        href: '/converters/wiff-to-mzml-guide',
        title: 'How to Convert WIFF to mzML',
        shortDesc: 'Step-by-step free ProteoWizard MSConvert GUI & CLI guide for AB Sciex .wiff.',
        badge: 'Vendor Guide',
        reverseSlug: 'mzml-to-mgf',
      },
    ],
  },
};

export function SuiteClusterLinks({ suiteKey, currentSlug }) {
  const suite = CONVERTER_SUITES[suiteKey];
  if (!suite) return null;

  const current = suite.tools.find((t) => t.slug === currentSlug);
  const reverseTool = current
    ? suite.tools.find((t) => t.slug === current.reverseSlug)
    : null;
  const otherTools = suite.tools.filter(
    (t) => t.slug !== currentSlug && t.slug !== reverseTool?.slug
  );

  return (
    <section className="g-px pb-16" aria-labelledby={`suite-cluster-${suiteKey}`}>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-zinc-900/60 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
              {suite.kicker}
            </p>
            <h2
              id={`suite-cluster-${suiteKey}`}
              className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
            >
              {suite.heading}
            </h2>
          </div>
          <Link
            href="/converters"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-600 hover:text-yellow-500 dark:text-yellow-400"
          >
            All Techolyze Converters
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {reverseTool && (
          <Link
            href={reverseTool.href}
            className="group mt-6 flex flex-col justify-between gap-4 rounded-xl border-2 border-yellow-500/40 bg-yellow-500/10 p-5 transition hover:border-yellow-400 hover:bg-yellow-500/15 sm:flex-row sm:items-center"
          >
            <div>
              <span className="inline-flex rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-zinc-950">
                Recommended Companion
              </span>
              <h3 className="mt-2 text-lg font-bold text-neutral-900 dark:text-white">
                {reverseTool.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-700 dark:text-zinc-300">
                {reverseTool.shortDesc}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-zinc-950 transition group-hover:bg-yellow-300">
              Open Tool
              <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition hover:-translate-y-0.5 hover:border-yellow-400 hover:shadow-md dark:border-neutral-800 dark:bg-zinc-900 dark:hover:border-yellow-500"
            >
              <div>
                <span className="inline-flex rounded-md border border-neutral-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-neutral-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {tool.badge}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-neutral-900 dark:text-white">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-zinc-400">
                  {tool.shortDesc}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                Open Tool
                <span className="ml-1 transition-transform group-hover:translate-x-1" aria-hidden="true">
                  &rarr;
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
