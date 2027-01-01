"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
          scrolled
            ? "border-b border-white/5 bg-[#0d0d0d]/85 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:px-12">
          <Link href="/" className="group flex items-center gap-2" aria-label="Caleb — home">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a855f7]">
              <span className="text-sm font-black text-white">AC</span>
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a855f7] opacity-0 blur-lg transition-opacity group-hover:opacity-100" />
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] px-1.5 py-1.5 backdrop-blur lg:flex"
            aria-label="Primary"
          >
            {SITE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium transition-all duration-300",
                  isActive(link.href)
                    ? "bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white"
                    : "text-white/50 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#7c3aed]/30 md:flex"
            >
              <Sparkles className="size-3.5" /> Hire Me
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/70 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[#0d0d0d]/97 backdrop-blur-xl lg:hidden">
          <div className="flex h-full flex-col px-5 py-5 sm:px-8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-white">AC</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white/70"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav className="mt-10 flex flex-1 flex-col gap-1" aria-label="Mobile">
              {SITE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-[#7c3aed]/15 text-white"
                      : "text-white/50 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact"
              className="mb-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-5 py-3 text-sm font-semibold text-white"
            >
              <Sparkles className="size-4" /> Hire Me
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
