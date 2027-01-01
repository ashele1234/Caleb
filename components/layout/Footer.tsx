"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Volume2, VolumeX } from "lucide-react";
import { seed } from "@/lib/content";
import { NAV_LINKS } from "./Nav";
import { usePreferences } from "@/components/providers/ThemeProvider";

export function Footer() {
  const { profile } = seed;
  const { sound, toggleSound, motion, toggleMotion } = usePreferences();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="mono-label">Let&apos;s build something</p>
            <h2 className="headline mt-4 text-[clamp(1.7rem,3.6vw,2.8rem)]">
              Have an idea worth
              <br />
              <span className="text-muted">taking seriously?</span>
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-[13px] font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                {copied ? <Check className="size-4 text-mint" /> : <Copy className="size-4" />}
                {copied ? "Copied" : profile.email}
              </button>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="mono-label">Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-muted transition-colors hover:text-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono-label">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-fg"
                >
                  <Github className="size-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-fg"
                >
                  <Linkedin className="size-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-fg"
                >
                  <Mail className="size-4" /> Email
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={sound}
                className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-fg"
              >
                {sound ? <Volume2 className="size-3" /> : <VolumeX className="size-3" />}
                Sound {sound ? "on" : "off"}
              </button>
              <button
                type="button"
                onClick={toggleMotion}
                aria-pressed={motion === "on"}
                className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-fg"
              >
                Motion {motion === "on" ? "on" : "off"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono tracking-[0.16em] uppercase">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono tracking-[0.16em] uppercase">
            Designed &amp; built by Caleb · Next.js · Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
