"use client";

import { useState } from "react";
import type { SkillGroup } from "@/lib/content";
import { cn } from "@/lib/utils";

const RADII = [0.44, 0.31, 0.44, 0.31];

/** Skills as particles orbiting a core. Click the core to accelerate the orbit. */
export function SkillOrbit({ groups }: { groups: SkillGroup[] }) {
  const [boost, setBoost] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const rings = groups.map((group, groupIndex) => ({
    group,
    radius: RADII[groupIndex % RADII.length],
    duration: 34 + groupIndex * 9,
    direction: groupIndex % 2 === 0 ? 1 : -1,
  }));

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-0 rounded-full border border-line" />
      <div className="absolute inset-[12%] rounded-full border border-line" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-line" />
      <div
        aria-hidden
        className="absolute inset-[30%] rounded-full opacity-60 blur-2xl"
        style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }}
      />

      <button
        type="button"
        onClick={() => setBoost((value) => !value)}
        aria-pressed={boost}
        className="absolute top-1/2 left-1/2 z-20 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/80 text-center backdrop-blur-md transition-colors hover:border-line-strong"
      >
        <span className="font-mono text-[8.5px] tracking-[0.18em] uppercase text-muted">
          {boost ? "Orbit ×2" : "Core"}
        </span>
        <span className="mt-1 text-[11px] font-medium">Click</span>
      </button>

      {rings.map((ring) => (
        <div
          key={ring.group.id}
          className="absolute inset-0"
          style={{
            animation: `spin-${ring.direction > 0 ? "cw" : "ccw"} ${boost ? ring.duration / 2.6 : ring.duration}s linear infinite`,
          }}
        >
          {ring.group.skills.map((skill, index) => {
            const angle = (index / ring.group.skills.length) * Math.PI * 2;
            const x = 50 + Math.cos(angle) * ring.radius * 100;
            const y = 50 + Math.sin(angle) * ring.radius * 100;
            const active = hovered === skill.name;
            return (
              <div
                key={skill.name}
                className="absolute"
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div
                  style={{
                    animation: `spin-${ring.direction > 0 ? "ccw" : "cw"} ${boost ? ring.duration / 2.6 : ring.duration}s linear infinite`,
                  }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHovered(skill.name)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(skill.name)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md transition-all",
                      active
                        ? "border-accent bg-accent/20 text-fg"
                        : "border-line bg-bg/80 text-muted hover:border-line-strong hover:text-fg",
                    )}
                  >
                    <span className="font-mono text-[8.5px] tracking-[0.1em] uppercase">
                      {skill.abbr}
                    </span>
                    <span className="hidden text-[10.5px] whitespace-nowrap sm:inline">
                      {skill.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <style>{`
        @keyframes spin-cw { to { transform: rotate(360deg); } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .absolute.inset-0[style*="animation"] { animation: none !important; }
          .absolute.inset-0[style*="animation"] > div > div { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
