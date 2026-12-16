export default function BlockHeader({ heading, description }) {
    return (
        <div className="flex flex-col gap-4 items-start w-full">
            <h2 className="w-full text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                {heading}
            </h2>
            <p className="w-full text-base sm:text-lg tracking-tight leading-relaxed text-neutral-400">
                {description}
            </p>
        </div>
    );
}