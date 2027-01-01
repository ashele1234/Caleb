"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/components/providers/ThemeProvider";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/journey", label: "Journey" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = usePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-3 py-2 transition-all duration-500 sm:px-4",
              scrolled ? "glass shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)]" : "border border-transparent",
            )}
          >
            <Link href="/" className="group flex items-center gap-3" aria-label="Code With Caleb — home">
              <span className="relative grid size-9 place-items-center overflow-hidden rounded-lg bg-fg text-[11px] font-bold tracking-tight text-bg">
                AC
                <span className="absolute inset-0 -translate-y-full bg-accent transition-transform duration-500 group-hover:translate-y-0" />
                <span className="absolute inset-0 grid place-items-center text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  AC
                </span>
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="mono-label !text-[9px] !tracking-[0.3em]">Code With Caleb</span>
                <span className="mt-1 text-[13px] font-medium tracking-tight">Ashele Caleb</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] transition-colors",
                    isActive(link.href)
                      ? "text-fg"
                      : "text-muted hover:text-fg",
                  )}
                >
                  {isActive(link.href) && (
                    <span className="absolute inset-0 rounded-full border border-line bg-surface-2" />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenPalette}
                className="hidden items-center gap-2 rounded-full border border-line px-3 py-2 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
                aria-label="Open command palette"
              >
                <Search className="size-3.5" />
                <span className="font-mono text-[10px] tracking-[0.14em]">⌘K</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? (
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
                  </svg>
                )}
              </button>

              <Link
                href="/contact"
                className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[12.5px] font-medium text-white transition-transform hover:-translate-y-0.5 sm:flex"
              >
                Hire Me
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid size-9 place-items-center rounded-full border border-line text-fg lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-xl lg:hidden">
          <div className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="mono-label">Navigation</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-10 place-items-center rounded-full border border-line"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>
            <nav className="mt-12 flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group flex items-baseline justify-between border-b border-line py-4",
                    isActive(link.href) ? "text-fg" : "text-muted",
                  )}
                >
                  <span className="headline text-[clamp(1.9rem,9vw,3rem)]">{link.label}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="flex items-center justify-between pt-6">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenPalette();
                }}
                className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[12px] text-muted"
              >
                <Search className="size-3.5" /> Command palette
              </button>
              <Link
                href="/contact"
                className="rounded-full bg-accent px-5 py-2.5 text-[12.5px] font-medium text-white"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
