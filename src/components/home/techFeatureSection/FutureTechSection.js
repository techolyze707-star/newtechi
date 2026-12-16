import FutureTechnologyBlog from "./FutureTechnologyBlog";
import ConverterToolsSection from "./ConverterToolsSection";
import ResearchInsightsSection from "./ResearchInsightsSection";

export default function FutureTechSection() {
    return (
        <>
            <FutureTechnologyBlog />
            <div className="w-full h-px bg-neutral-800" />
            <ConverterToolsSection />
            <div className="w-full h-px bg-neutral-800" />
            <ResearchInsightsSection />
        </>
    );
}