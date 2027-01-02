"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerParent } from "./variants";

/** Releases each <StaggerItem> in sequence once it is mounted. */
export function Stagger({
  children,
  className,
  stagger = 0.09,
  delay = 0.05,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
