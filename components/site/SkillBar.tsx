"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

/** A proficiency bar that fills once, when it scrolls into view. */
export function SkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-white/80">{name}</span>
        <span className="text-xs text-[#a855f7]">{value}%</span>
      </div>
      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/8"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={name}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7]"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </div>
    </div>
  );
}
