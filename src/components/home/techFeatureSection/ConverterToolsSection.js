import Link from 'next/link';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import BlockHeader from './BlockHeader';
import FeatureCard from './FeatureCard';

function ConverterToolsSection() {
  const features = [
    {
      title: 'Private & Local Processing',
      description: 'Conversions run locally in your browser with zero server uploads, keeping sensitive files completely private.',
    },
    {
      title: 'Developer & Firmware Formats',
      description: 'Convert config files (YAML, TOML, JSON, ENV, INI) alongside binary, Intel HEX, SREC, and XCAL calibration files.',
    },
    {
      title: 'Finance, Calendar & Contacts',
      description: 'Transform accounting files (QBO, IIF, OFX, MT940), calendar schedules (ICS, CSV, Excel), and vCard contacts.',
    },
    {
      title: 'Specialized Utilities',
      description: 'Includes Nepali font, Unicode, and BS/AD date tools plus mass spectrometry and proteomics converters.',
    },
  ];

  return (
    <section className="flex flex-col lg:flex-row items-start w-full py-16 gap-10 lg:gap-0">
      {/* Left Column */}
      <div className="w-full lg:w-[36%] lg:pr-12 lg:border-r lg:border-neutral-800 flex flex-col gap-6 justify-center items-start">
        <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400">
          <ArrowLeftRight className="w-6 h-6" aria-hidden="true" />
        </div>
        <BlockHeader
          heading="Browser Converter Tools"
          description="Convert specialized files right in your browser with fast, private utilities built for developers, analysts, and everyday workflows."
        />
        <Link
          href="/converters"
          prefetch={false}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-yellow-400 text-neutral-900 font-semibold text-sm hover:bg-yellow-300 transition-colors"
        >
          <span>Explore Converters</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Right Column */}
      <div className="w-full lg:w-[64%] lg:pl-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature, idx) => (
          <FeatureCard
            key={idx}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default ConverterToolsSection;
