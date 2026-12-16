"use client";
import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const SectionHeader = ({ badge, heading, buttonText }) => {
  return (
    <section className="w-full bg-zinc-900/70 border-y border-neutral-800 py-12 max-sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4 justify-center items-start">
        {badge && <Badge>{badge}</Badge>}

        <div className="flex justify-between items-center w-full gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            {heading && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white">
                {heading}
              </h2>
            )}
          </div>

          {buttonText && (
            <div className="max-sm:w-full">
              <ViewAllButton text={buttonText} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const ViewAllButton = ({ text, href = "/blogs" }) => {
  const router = useRouter();
  return (
    <button
      className="flex gap-1 items-center px-5 py-3.5 rounded-lg border bg-neutral-900 border-neutral-800 text-neutral-200 hover:bg-neutral-800 hover:border-yellow-400/40 hover:text-white transition-colors max-sm:justify-center max-sm:w-full"
      onClick={() => router.push(href)}
    >
      <span className="text-sm tracking-tight leading-5">{text}</span>
      <Image
        src="/assets/arrow-up-right.svg"
        alt="arrow icon"
        width={15}
        height={15}
        className="ml-2"
      />
    </button>
  );
};

export const Badge = ({ children }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full">
      {children}
    </span>
  );
};

export default SectionHeader;
