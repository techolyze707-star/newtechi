import Link from 'next/link';

export const CALENDAR_CLUSTER_TOOLS = [
  {
    slug: 'csv-to-ics',
    href: '/converters/csv-to-ics',
    title: 'CSV to ICS Converter',
    shortDesc: 'Convert CSV event spreadsheets into Google Calendar & Outlook .ics files.',
    badge: 'Schedule Export',
    reverseSlug: 'ics-to-csv',
  },
  {
    slug: 'ics-to-csv',
    href: '/converters/ics-to-csv',
    title: 'ICS to CSV Converter',
    shortDesc: 'Parse iCalendar VEVENT blocks into clean, filterable CSV tables.',
    badge: 'Calendar Export',
    reverseSlug: 'csv-to-ics',
  },
  {
    slug: 'ics-to-excel',
    href: '/converters/ics-to-excel',
    title: 'ICS to Excel (.xlsx) Converter',
    shortDesc: 'Open any .ics calendar file directly in Microsoft Excel with auto-fit columns.',
    badge: 'Excel / Reporting',
    reverseSlug: 'excel-to-ics',
  },
  {
    slug: 'excel-to-ics',
    href: '/converters/excel-to-ics',
    title: 'Excel (.xlsx) to ICS Converter',
    shortDesc: 'Turn .xlsx and .xls event spreadsheets into bulk .ics calendar imports.',
    badge: 'Excel Import',
    reverseSlug: 'ics-to-excel',
  },
  {
    slug: 'ics-to-json',
    href: '/converters/ics-to-json',
    title: 'ICS to JSON Converter',
    shortDesc: 'Extract .ics schedules into Standard JSON, FullCalendar, or RFC 7265 jCal.',
    badge: 'Developer API',
    reverseSlug: 'json-to-ics',
  },
  {
    slug: 'json-to-ics',
    href: '/converters/json-to-ics',
    title: 'JSON to ICS Converter',
    shortDesc: 'Compile JSON arrays, FullCalendar, or Google Calendar API JSON into .ics.',
    badge: 'Developer API',
    reverseSlug: 'ics-to-json',
  },
  {
    slug: 'ics-merger',
    href: '/converters/ics-merger',
    title: 'ICS Calendar Merger',
    shortDesc: 'Combine multiple .ics files locally with UID deduplication & date sorting.',
    badge: 'Calendar Utility',
    reverseSlug: 'ics-to-excel',
  },
  {
    slug: 'vcf-to-csv',
    href: '/converters/vcf-to-csv',
    title: 'VCF to CSV Converter',
    shortDesc: 'Convert Apple, Google & Outlook .vcf vCards into CSV or Excel spreadsheets.',
    badge: 'Contacts',
    reverseSlug: 'csv-to-vcf',
  },
  {
    slug: 'csv-to-vcf',
    href: '/converters/csv-to-vcf',
    title: 'CSV to VCF Converter',
    shortDesc: 'Convert CSV or Excel contact lists into vCard 3.0 / 4.0 (.vcf) address books.',
    badge: 'Contacts',
    reverseSlug: 'vcf-to-csv',
  },
];

export function CalendarClusterLinks({ currentSlug }) {
  const current = CALENDAR_CLUSTER_TOOLS.find((t) => t.slug === currentSlug);
  const reverseTool = current
    ? CALENDAR_CLUSTER_TOOLS.find((t) => t.slug === current.reverseSlug)
    : null;
  const otherTools = CALENDAR_CLUSTER_TOOLS.filter(
    (t) => t.slug !== currentSlug && t.slug !== reverseTool?.slug
  );

  return (
    <section className="g-px pb-16" aria-labelledby="calendar-cluster-heading">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-zinc-900/60 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
              Calendar, Schedule &amp; Contacts Suite
            </p>
            <h2
              id="calendar-cluster-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
            >
              Related Calendar &amp; Contact Converters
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

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
