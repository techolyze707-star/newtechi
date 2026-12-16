import Image from "next/image";
import FeatureCard from "./FeatureCard";
import BlockHeader from "./BlockHeader";

function ResearchInsightsSection() {
  const features = [
    {
      title: "In-Depth Analysis",
      description: "Thorough research articles and side-by-side comparisons crafted for deeper understanding.",
    },
    {
      title: "Visual Comparisons",
      description: "Structured comparison tables, diagrams, and visual aids to simplify complex topics.",
    },
    {
      title: "Emerging Trends",
      description: "Explore shifting ecosystems across AI tooling, open-source platforms, and cloud workflows.",
    },
    {
      title: "Trusted Perspectives",
      description: "Curated insights backed by engineering experience, documentation, and real-world testing.",
    },
  ];

  return (
    <section className="flex flex-col lg:flex-row items-start w-full py-16 gap-10 lg:gap-0">
      {/* Left Column */}
      <div className="w-full lg:w-[36%] lg:pr-12 lg:border-r lg:border-neutral-800 flex flex-col gap-6 justify-center items-start">
        <Image src="/assets/r-blog.svg" width={50} height={50} alt="Research Insights" />
        <BlockHeader
          heading="Research Insights"
          description="Dive deeper into technical architectures, tool benchmarks, and emerging technology concepts."
        />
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

export default ResearchInsightsSection;
