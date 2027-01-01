"use client";

import { TECH_TICKER } from "@/lib/content";

export function TechTicker() {
  const items = [...TECH_TICKER, ...TECH_TICKER];

  return (
    <section aria-label="Technology stack" className="relative border-y border-line py-5">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="ticker-track flex w-max items-center gap-10">
          {items.map((tech, index) => (
            <span key={`${tech}-${index}`} className="flex items-center gap-10">
              <span className="font-mono text-[11px] tracking-[0.24em] whitespace-nowrap uppercase text-muted">
                {tech}
              </span>
              <span className="size-1 rounded-full bg-accent/60" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
