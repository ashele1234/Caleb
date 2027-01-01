"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/components/providers/ThemeProvider";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-medium transition-colors will-change-transform";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-fg/90",
  ghost: "text-muted hover:text-fg",
  outline: "border border-line text-fg hover:border-line-strong hover:bg-surface-2",
};

/** A button/link that leans toward the pointer — subtle, capped at 8px. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
  ariaLabel,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduceMotion } = usePreferences();

  const onMove = (event: React.PointerEvent) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    ref.current.style.transform = `translate3d(${dx * 8}px, ${dy * 6}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  const inner = (
    <span ref={ref} className="inline-flex items-center gap-2 transition-transform duration-300">
      {children}
    </span>
  );

  const shared = {
    className: cn(base, variants[variant], className),
    onPointerMove: onMove,
    onPointerLeave: reset,
    "aria-label": ariaLabel,
  };

  if (href) {
    if (external) {
      return (
        <a {...shared} href={href} target="_blank" rel="noreferrer noopener">
          {inner}
        </a>
      );
    }
    return (
      <Link {...shared} href={href}>
        {inner}
      </Link>
    );
  }

  return (
    <button {...shared} type={type} onClick={onClick}>
      {inner}
    </button>
  );
}
