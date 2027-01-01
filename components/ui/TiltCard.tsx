"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/components/providers/ThemeProvider";

/** Pointer-driven 3D tilt with a soft specular sheen. */
export function TiltCard({
  children,
  className,
  intensity = 8,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const { reduceMotion } = usePreferences();

  const onMove = (event: React.PointerEvent) => {
    const el = wrap.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * intensity}deg) rotateY(${(px - 0.5) * intensity}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };

  const reset = () => {
    const el = wrap.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={wrap}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn("relative transition-transform duration-300 ease-out will-change-transform", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.10), transparent 60%)",
        }}
      />
    </div>
  );
}
