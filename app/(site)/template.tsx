"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

/** Fades each route in. Opacity only — a transform here would trap fixed children. */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
