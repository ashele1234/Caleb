"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

const CODE_SKILLS = [
  { name: "HTML5", filled: 5 },
  { name: "CSS3", filled: 4 },
  { name: "JavaScript", filled: 5 },
  { name: "React", filled: 5 },
  { name: "Tailwind", filled: 5 },
];

const CODE_LINES = [
  { key: "name:", value: '"Ashele"', color: "#f7df1e" },
  { key: "role:", value: '"Frontend"', color: "#61dafb" },
  { key: "skills:", value: "[ ... ]", color: "#4ade80" },
  { key: "coffee:", value: "Infinity", color: "#fb923c" },
];

/** The index.jsx card, sliding in from the right behind the portrait. */
export function HeroCodeCard() {
  return (
    <motion.div
      className="order-3 flex flex-1 justify-end"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
    >
      <div className="w-full max-w-[220px] overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f0f] shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#161616] px-4 py-2.5">
          <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto text-[10px] text-white/20">index.jsx</span>
        </div>
        <div className="p-4">
          <p className="mb-0.5 text-xs text-[#a855f7]">const dev = {"{"}</p>
          {CODE_LINES.map((line) => (
            <div key={line.key} className="flex items-center py-0.5 pl-4">
              <span className="mr-1 text-xs text-white/40">{line.key}</span>
              <span className="font-mono text-xs" style={{ color: line.color }}>
                {line.value}
              </span>
            </div>
          ))}
          <p className="mt-0.5 text-xs text-[#a855f7]">{"}"}</p>

          <div className="mt-3 border-t border-white/5 pt-3">
            {CODE_SKILLS.map((skill) => (
              <div key={skill.name} className="flex items-center justify-between py-1">
                <span className="text-[10px] text-white/50">{skill.name}</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        background: index < skill.filled ? "#7c3aed" : "rgba(255, 255, 255, 0.1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
