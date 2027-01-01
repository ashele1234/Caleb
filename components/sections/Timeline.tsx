"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { JourneyStep } from "@/lib/content";

/** A laser line scans the timeline as you scroll; each step reveals on entry. */
export function Timeline({ steps }: { steps: JourneyStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const height = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative pl-10 sm:pl-16">
      <div className="absolute top-0 bottom-0 left-[9px] w-px bg-line sm:left-[15px]" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute top-0 left-[9px] w-px origin-top bg-gradient-to-b from-accent via-accent to-mint sm:left-[15px]"
        style={{ height: reduce ? "100%" : height }}
      />

      <ol className="space-y-14">
        {steps.map((step, index) => (
          <li key={step.id} className="relative">
            <span
              className="absolute top-1.5 -left-10 grid size-[19px] place-items-center rounded-full border border-line bg-bg sm:-left-16 sm:size-[31px]"
              aria-hidden
            >
              <span className="size-1.5 rounded-full bg-accent" />
            </span>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-accent">
                  {step.phase}
                </span>
                <span className="h-px flex-1 bg-line" aria-hidden />
                <span className="font-mono text-[9.5px] tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="headline mt-3 text-[clamp(1.25rem,2.6vw,1.9rem)]">{step.title}</h3>
              <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{step.body}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
