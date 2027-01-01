"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

/** Portrait column: one entrance, then a slow float the OS can switch off. */
export function HeroPortrait({ photo, name }: { photo: string; name: string }) {
  return (
    <motion.div
      className="relative order-1 flex-shrink-0 lg:order-2"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
    >
      <motion.div
        className="relative w-[260px] sm:w-[300px] md:w-[320px]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#7c3aed]/30 via-transparent to-[#a855f7]/20 blur-2xl" />
        <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#7c3aed]/50 to-[#a855f7]/30" />
        <Image
          src={photo}
          alt={name}
          width={640}
          height={853}
          priority
          sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, 320px"
          className="relative aspect-[3/4] w-full rounded-3xl object-cover"
          style={{ filter: "grayscale(0.3) contrast(1.1)" }}
        />
        <div className="absolute top-12 -left-6 rounded-2xl border border-white/10 bg-[#111]/90 px-4 py-2.5 shadow-xl backdrop-blur">
          <p className="text-xs font-bold text-white">React Developer</p>
          <p className="text-[10px] text-white/40">2+ Years Exp.</p>
        </div>
        <div className="absolute -right-6 bottom-16 rounded-2xl border border-[#7c3aed]/30 bg-[#7c3aed]/90 px-4 py-2.5 shadow-xl backdrop-blur">
          <p className="text-xs font-bold text-white">15+ Projects</p>
          <p className="text-[10px] text-white/70">Delivered</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
