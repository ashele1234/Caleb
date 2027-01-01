"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/providers/ThemeProvider";

/**
 * The "bioluminescent blueprint": a faint 12-column grid whose lines glow
 * near the pointer. Pure CSS gradients + one custom property, no layout cost.
 */
export function GridField() {
  const ref = useRef<HTMLDivElement>(null);
  const { reduceMotion } = usePreferences();

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty("--gx", `${event.clientX}px`);
        el.style.setProperty("--gy", `${event.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(circle 620px at var(--gx, 50%) var(--gy, 30%), #000 0%, transparent 78%)",
        WebkitMaskImage:
          "radial-gradient(circle 620px at var(--gx, 50%) var(--gy, 30%), #000 0%, transparent 78%)",
        opacity: 0.9,
      }}
    />
  );
}
