"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/providers/ThemeProvider";

/**
 * A circular glass ring that trails the pointer on fine-pointer devices.
 * The native cursor stays visible so nothing about pointing changes.
 */
export function CursorLens() {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const { reduceMotion } = usePreferences();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine && !reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return;
    const el = ring.current;
    if (!el) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let frame = 0;
    let active = false;

    const move = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!active) {
        active = true;
        el.style.opacity = "1";
      }
      const hovered = (event.target as HTMLElement | null)?.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='grow']",
      );
      el.dataset.grow = hovered ? "true" : "false";
    };

    const leave = () => {
      active = false;
      el.style.opacity = "0";
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${el.dataset.grow === "true" ? 1.9 : 1})`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[80] size-8 rounded-full border border-fg/40 opacity-0 mix-blend-difference transition-[width,height,opacity] duration-200 will-change-transform"
      style={{ backdropFilter: "blur(1px)" }}
    />
  );
}
