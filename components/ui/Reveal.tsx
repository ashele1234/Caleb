"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/variants";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fade-and-rise on first view. MotionConfig drops the movement when the OS asks. */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  align = "left",
  className,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden />
        <span className="mono-label">{label}</span>
      </div>
      <h2 className="headline text-section max-w-3xl">{title}</h2>
      {intro && <p className="max-w-xl text-[15px] leading-relaxed text-muted balance">{intro}</p>}
    </div>
  );
}
