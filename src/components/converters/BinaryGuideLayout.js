export function BinaryJsonLd({ pageUrl, appName, appDescription, breadcrumbTitle, faqs }) {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: appName,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    url: pageUrl,
    description: appDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://techolyze.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Converters',
        item: 'https://techolyze.com/converters',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: breadcrumbTitle,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
    </>
  );
}

export default function BinaryGuideLayout({
  quickStartTitle,
  steps,
  howItWorksTitle,
  howItWorksParagraphs,
  exampleTitle,
  inputExampleLabel,
  inputExampleCode,
  outputExampleLabel,
  outputExampleCode,
  specTitle,
  specRows,
  useCasesTitle,
  useCases,
  troubleshootingTitle,
  troubleshooting,
  faqs,
}) {
  return (
    <section className="g-px pb-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-black/20 md:p-8">
        {/* Quick Start */}
        <h2 className="text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {quickStartTitle}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
                Step {idx + 1}
              </p>
              <h3 className="mt-1 text-base font-bold text-neutral-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {howItWorksTitle}
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-7 text-neutral-700 dark:text-neutral-200 md:text-base">
          {howItWorksParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Real Input -> Output Example */}
        <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {exampleTitle}
        </h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-900 dark:text-white">
              {inputExampleLabel}
            </h3>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100">
              {inputExampleCode}
            </pre>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-900 dark:text-white">
              {outputExampleLabel}
            </h3>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100">
              {outputExampleCode}
            </pre>
          </div>
        </div>

        {/* Format Specification Table */}
        <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {specTitle}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-100 text-xs font-bold uppercase tracking-wider text-neutral-700 dark:bg-zinc-900 dark:text-zinc-300">
              <tr>
                <th className="px-4 py-3">Property / Field</th>
                <th className="px-4 py-3">Specification</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700 dark:divide-neutral-800 dark:text-neutral-300">
              {specRows.map((row) => (
                <tr key={row.field}>
                  <td className="px-4 py-3 font-semibold text-neutral-900 dark:text-white">{row.field}</td>
                  <td className="px-4 py-3 font-mono text-xs">{row.spec}</td>
                  <td className="px-4 py-3">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Use Cases & Troubleshooting */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/50">
            <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white">
              {useCasesTitle}
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {useCases.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/50">
            <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white">
              {troubleshootingTitle}
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {troubleshooting.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQs */}
        <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/50"
            >
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
