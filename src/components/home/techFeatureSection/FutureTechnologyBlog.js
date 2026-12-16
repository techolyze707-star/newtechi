import BlockHeader from './BlockHeader';
import FeatureCard from './FeatureCard';
import Image from 'next/image';

function FutureTechnologyBlog() {
  const features = [
    {
      title: 'Comprehensive Library',
      description: 'A growing collection of in-depth articles covering emerging tech trends, software, and breakthroughs.',
    },
    {
      title: 'Broad Coverage',
      description: 'Articles span AI, developer tooling, operating systems, hardware, and everyday tech workflows.',
    },
    {
      title: 'Regular Updates',
      description: 'Fresh guides and updated comparisons published regularly to keep pace with evolving platforms.',
    },
    {
      title: 'Practical & Authoritative',
      description: 'Clear, hands-on walkthroughs written to help you make informed decisions and solve real problems.',
    },
  ];

  return (
    <section className="flex flex-col lg:flex-row items-start w-full py-16 gap-10 lg:gap-0">
      {/* Left Panel */}
      <div className="w-full lg:w-[36%] lg:pr-12 lg:border-r lg:border-neutral-800 flex flex-col gap-6 justify-center items-start">
        <Image src="/assets/f-blog.svg" width={50} height={50} alt="Future Technology Blog" />
        <BlockHeader
          heading="Future Technology Blog"
          description="Stay informed with practical guides, comparisons, and insights dedicated to modern and emerging technology."
        />
      </div>

      {/* Right Grid */}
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

export default FutureTechnologyBlog;
