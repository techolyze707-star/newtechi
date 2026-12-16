function FeatureCard({ title, description }) {
  return (
    <article className="flex flex-col flex-1 gap-3 items-start p-6 sm:p-8 rounded-xl border bg-zinc-900 border-neutral-800 hover:border-neutral-700 transition-colors">
      <h3 className="w-full text-lg sm:text-xl font-semibold tracking-tight leading-snug text-white">
        {title}
      </h3>
      <p className="w-full text-sm sm:text-base tracking-tight leading-relaxed text-neutral-400">
        {description}
      </p>
    </article>
  );
}

export default FeatureCard;
