"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/content";

export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const items = testimonials.filter((item) => item.published);
  const [index, setIndex] = useState(0);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center">
        <p className="mono-label">Testimonials</p>
        <p className="mt-3 text-[14px] text-muted">
          No testimonials published yet. Real client feedback will appear here — nothing is
          fabricated in the meantime.
        </p>
      </div>
    );
  }

  const active = items[index % items.length];

  return (
    <div className="relative rounded-2xl border border-line bg-surface/60 p-8 backdrop-blur-md sm:p-12">
      <Quote className="size-6 text-accent" aria-hidden />
      <blockquote className="mt-6 text-[clamp(1.1rem,2.2vw,1.6rem)] leading-snug tracking-tight balance">
        “{active.quote}”
      </blockquote>
      <div className="mt-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-[13.5px] font-medium">{active.name}</p>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">{active.role}</p>
        </div>
        {items.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="grid size-9 place-items-center rounded-full border border-line hover:border-line-strong"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="grid size-9 place-items-center rounded-full border border-line hover:border-line-strong"
              aria-label="Next testimonial"
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
