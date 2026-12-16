import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Code2,
  MonitorSmartphone,
  ArrowLeftRight,
  Lock,
  BookOpen,
  Layers,
  Compass,
} from 'lucide-react';

export const metadata = {
  title: 'About Techolyze | Practical Tech Guides & Browser File Converters',
  description:
    'Learn about Techolyze—our mission to publish practical AI, software development, and systems guides alongside fast, privacy-first browser-based file converters.',
  keywords: [
    'about techolyze',
    'tech tutorials',
    'AI tools and workflows',
    'software development guides',
    'browser file converters',
    'private local file conversion',
    'developer utilities',
  ],
  alternates: {
    canonical: 'https://techolyze.com/about',
  },
  openGraph: {
    title: 'About Techolyze | Practical Tech Guides & Browser File Converters',
    description:
      'Learn about Techolyze—our mission to publish practical AI, software development, and systems guides alongside fast, privacy-first browser-based file converters.',
    url: 'https://techolyze.com/about',
    siteName: 'Techolyze',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Techolyze',
      },
    ],
  },
};

const CORE_PILLARS = [
  {
    icon: Lock,
    title: 'Local & Private',
    description: 'Client-side file converters with zero server uploads.',
  },
  {
    icon: BookOpen,
    title: 'Hands-On Guides',
    description: 'Actionable tutorials, comparisons, and developer walkthroughs.',
  },
  {
    icon: Layers,
    title: 'Specialized Utilities',
    description: 'Purpose-built converters for niche technical and office formats.',
  },
  {
    icon: Compass,
    title: 'Reader-First Focus',
    description: 'Clear trade-offs and practical advice built to save you time.',
  },
];

const EDITORIAL_TOPICS = [
  {
    icon: Cpu,
    title: 'AI Tools & Automation',
    description:
      'Practical guides on open-source and offline LLMs, AI apps, no-code agents, and workflow automation.',
  },
  {
    icon: Code2,
    title: 'Web & Software Development',
    description:
      'Tutorials and comparisons covering React, Next.js, JavaScript, rich-text editors, developer tooling, hosting, and SEO best practices.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Systems, Hardware & OS Guides',
    description:
      'Operating system alternatives (Linux, ChromeOS Flex, FydeOS), hardware explainers, Android automation, and emerging technology.',
  },
];

const CONVERTER_CATEGORIES = [
  {
    title: 'Binary, Firmware & ECU Calibration',
    description: 'BIN, Intel HEX, SREC, XCAL, XML, and TunerPro XDF utilities.',
  },
  {
    title: 'Developer Config & Format Tools',
    description: 'Convert between YAML, TOML, JSON, ENV, INI, and Properties formats.',
  },
  {
    title: 'Accounting & Banking Exports',
    description: 'Transform QBO, IIF, OFX, QFX, MT940, and CSV financial files.',
  },
  {
    title: 'Calendar, Schedule & Contacts',
    description: 'Convert and merge ICS calendars with CSV, Excel, JSON, and vCard contacts.',
  },
  {
    title: 'Nepali Font, Unicode & Date Tools',
    description: 'Preeti, Kantipur, Fontasy Himali, Romanized, and BS/AD date conversion.',
  },
  {
    title: 'Mass Spectrometry & Proteomics',
    description: 'Work with mzML, mzXML, MGF, CSV, and WIFF conversion workflows.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#171717] text-white pt-24 pb-16">
      {/* Breadcrumbs / Back */}
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 mb-6">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-yellow-400 transition-colors text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </nav>

      {/* Hero Header Section */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
          <span className="text-xs font-bold tracking-wider uppercase text-yellow-400">
            About Techolyze
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl">
          Practical Tech Insights and Privacy-First Browser Converters
        </h1>
        <p className="text-lg text-zinc-400 max-w-3xl leading-relaxed font-light">
          Techolyze combines hands-on technical guides, software and AI comparisons, and operating
          system or hardware walkthroughs with a suite of fast, browser-based file conversion tools
          that run locally on your device.
        </p>
      </header>

      {/* Core Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-white">{pillar.title}</h2>
                <p className="text-sm text-zinc-400 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission & Standards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 border-t border-zinc-800/60 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Mission Description */}
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Our Mission: Useful Knowledge, Practical Tools
            </h2>
            <p className="text-zinc-300 leading-relaxed font-light">
              Finding straightforward technical answers or reliable file conversion tools shouldn&apos;t
              mean wading through fluff, paywalls, forced signups, or uploading private documents to
              unknown servers.
            </p>
            <p className="text-zinc-300 leading-relaxed font-light">
              Techolyze pairs clear, practical technical writing with immediate, privacy-respecting
              browser utilities—helping developers, analysts, students, and everyday users solve real
              problems without unnecessary jargon.
            </p>
          </div>

          {/* How We Build & Review */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3 text-yellow-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              <h3 className="text-xl font-bold">How We Build &amp; Review</h3>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">
              Everything we publish and ship follows three straightforward commitments:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0 mt-2" />
                <span className="text-sm text-zinc-300 font-light">
                  <strong>Hands-On Verification:</strong> Tutorials, comparisons, and setup steps are
                  grounded in real testing and current documentation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0 mt-2" />
                <span className="text-sm text-zinc-300 font-light">
                  <strong>Privacy by Architecture:</strong> File converters run locally in your
                  browser so sensitive financial, config, calendar, or firmware files never leave
                  your machine.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0 mt-2" />
                <span className="text-sm text-zinc-300 font-light">
                  <strong>Objective &amp; Clear:</strong> Comparisons weigh real pros, cons, and use
                  cases so readers can pick the right tool or workflow quickly.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Editorial Coverage */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 border-t border-zinc-800/60 pt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 text-center tracking-tight">
          What We Write About
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.title}
                className="bg-zinc-900/30 border border-zinc-800/60 p-6 rounded-2xl flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-800/60 border border-zinc-700 flex items-center justify-center text-yellow-400">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white">{topic.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-light">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Browser Converter Suite */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 border-t border-zinc-800/60 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-yellow-400 text-xs font-bold tracking-wider uppercase">
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span>Converter Suite</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Privacy-First Browser Converters
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
              Convert specialized developer, financial, calendar, language, and scientific files
              directly in your browser with instant output and zero server uploads.
            </p>
          </div>
          <Link
            href="/converters"
            prefetch={false}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-yellow-400 text-neutral-900 font-semibold text-sm hover:bg-yellow-300 transition-colors w-fit shrink-0"
          >
            <span>Explore All Converters</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONVERTER_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 flex flex-col gap-2"
            >
              <h3 className="text-base font-bold text-white">{category.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-800/60 pt-16">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Explore Techolyze or Share Feedback
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
              Browse our latest articles, try the browser-based converters, or reach out with
              corrections, questions, or ideas for new tools.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/blogs"
              prefetch={false}
              className="px-5 py-2.5 rounded-lg bg-yellow-400 text-neutral-900 font-semibold text-sm hover:bg-yellow-300 transition-colors"
            >
              Browse Articles
            </Link>
            <Link
              href="/converters"
              prefetch={false}
              className="px-5 py-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 font-semibold text-sm hover:bg-zinc-700 transition-colors"
            >
              Open Converters
            </Link>
            <Link
              href="/contact"
              prefetch={false}
              className="px-5 py-2.5 rounded-lg bg-transparent text-zinc-300 border border-zinc-700 font-semibold text-sm hover:text-yellow-400 hover:border-yellow-400/50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
