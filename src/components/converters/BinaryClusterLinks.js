import Link from 'next/link';

export const BINARY_CLUSTER_TOOLS = [
  {
    slug: 'bin-to-xcal',
    href: '/converters/bin-to-xcal',
    title: 'BIN to XCAL Converter',
    shortDesc: 'Convert raw .bin calibration files back into Intel HEX or XML .xcal.',
    badge: 'ECU Tuning',
    reverseSlug: 'xcal-to-bin',
  },
  {
    slug: 'xcal-to-bin',
    href: '/converters/xcal-to-bin',
    title: 'XCAL to BIN Converter',
    shortDesc: 'Compile Intel HEX or XML .xcal calibration files into raw .bin images.',
    badge: 'ECU Tuning',
    reverseSlug: 'bin-to-xcal',
  },
  {
    slug: 'bin-to-xml',
    href: '/converters/bin-to-xml',
    title: 'BIN to XML Converter',
    shortDesc: 'Extract .bin files into structured Parameter, HexBlock, or Base64 XML.',
    badge: 'Binary / XML',
    reverseSlug: 'xml-to-bin',
  },
  {
    slug: 'xml-to-bin',
    href: '/converters/xml-to-bin',
    title: 'XML to BIN Converter',
    shortDesc: 'Compile Parameter, Table, HexBlock, or Base64 XML back to raw .bin.',
    badge: 'Binary / XML',
    reverseSlug: 'bin-to-xml',
  },
  {
    slug: 'bin-to-hex',
    href: '/converters/bin-to-hex',
    title: 'BIN to Intel HEX Converter',
    shortDesc: 'Encode raw firmware .bin images into 32-bit Intel HEX (.hex) records.',
    badge: 'Firmware',
    reverseSlug: 'hex-to-bin',
  },
  {
    slug: 'hex-to-bin',
    href: '/converters/hex-to-bin',
    title: 'Intel HEX to BIN Converter',
    shortDesc: 'Decode .hex / .ihex records into padded .bin with checksum verification.',
    badge: 'Firmware',
    reverseSlug: 'bin-to-hex',
  },
  {
    slug: 'bin-to-srec',
    href: '/converters/bin-to-srec',
    title: 'BIN to SREC Converter',
    shortDesc: 'Convert .bin firmware into Motorola S-Record (.srec / .s19 / S1-S3).',
    badge: 'Automotive',
    reverseSlug: 'srec-to-bin',
  },
  {
    slug: 'srec-to-bin',
    href: '/converters/srec-to-bin',
    title: 'SREC to BIN Converter',
    shortDesc: 'Decode Motorola S19/S28/S37/MOT files to raw .bin with CRC-32 checks.',
    badge: 'Automotive',
    reverseSlug: 'bin-to-srec',
  },
  {
    slug: 'xcal-to-xml',
    href: '/converters/xcal-to-xml',
    title: 'XCAL to XML Converter',
    shortDesc: 'Normalize Intel HEX or legacy .xcal files into clean, readable XML.',
    badge: 'ECU Tuning',
    reverseSlug: 'xml-to-xcal',
  },
  {
    slug: 'xml-to-xcal',
    href: '/converters/xml-to-xcal',
    title: 'XML to XCAL Converter',
    shortDesc: 'Convert calibration XML into Intel HEX or Calibration XML .xcal.',
    badge: 'ECU Tuning',
    reverseSlug: 'xcal-to-xml',
  },
  {
    slug: 'bin-to-xdf',
    href: '/converters/bin-to-xdf',
    title: 'BIN to XDF Generator',
    shortDesc: 'Auto-detect calibration maps in .bin files and export TunerPro .xdf.',
    badge: 'TunerPro',
    reverseSlug: 'bin-to-xcal',
  },
];

export function ClusterBreadcrumb({ currentTitle }) {
  return (
    <nav aria-label="Breadcrumb" className="g-px pt-3 pb-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/converters" className="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
            Converters
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="font-semibold text-neutral-900 dark:text-neutral-100" aria-current="page">
          {currentTitle}
        </li>
      </ol>
    </nav>
  );
}

export function BinaryClusterLinks({ currentSlug }) {
  const current = BINARY_CLUSTER_TOOLS.find((t) => t.slug === currentSlug);
  const reverseTool = current
    ? BINARY_CLUSTER_TOOLS.find((t) => t.slug === current.reverseSlug)
    : null;
  const otherTools = BINARY_CLUSTER_TOOLS.filter(
    (t) => t.slug !== currentSlug && t.slug !== reverseTool?.slug
  );

  return (
    <section className="g-px pb-16" aria-labelledby="binary-cluster-heading">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-zinc-900/60 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
              Binary, Firmware &amp; ECU Calibration Suite
            </p>
            <h2
              id="binary-cluster-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
            >
              Related Binary &amp; Firmware Converters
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
                Reverse Direction
              </span>
              <h3 className="mt-2 text-lg font-bold text-neutral-900 dark:text-white">
                {reverseTool.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-700 dark:text-zinc-300">
                {reverseTool.shortDesc}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-zinc-950 transition group-hover:bg-yellow-300">
              Open Reverse Tool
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
