"use client";

import Link from "next/link";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { HeroScene } from "@/components/three/HeroScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePreferences } from "@/components/providers/ThemeProvider";
import type { Profile } from "@/lib/content";

const WORDS = ["Building", "digital", "experiences", "that", "matter."];

export function Hero({ profile }: { profile: Profile }) {
  const { reduceMotion } = usePreferences();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      {/* 3D layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroScene className="absolute top-1/2 right-[-22%] h-[115vh] w-[115vw] -translate-y-1/2 opacity-70 sm:right-[-18%] sm:w-[85vw] lg:right-[-6%] lg:h-[120vh] lg:w-[62vw] lg:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent lg:via-bg/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 backdrop-blur-md">
                <span className="pulse-dot size-1.5 rounded-full bg-mint" />
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                  {profile.availability ? "Available for work" : "Currently engaged"}
                </span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
                {profile.location} · WAT
              </span>
            </motion.div>

            <p className="mono-label mt-10">{profile.name}</p>

            <h1 className="display mt-4 text-hero">
              {WORDS.map((word, index) => (
                <Fragment key={word}>
                  <motion.span
                    className="inline-block"
                    initial={reduceMotion ? false : { opacity: 0, y: "0.4em" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.1 + index * 0.075, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {index === 2 ? (
                      <span className="bg-gradient-to-br from-fg via-fg to-accent bg-clip-text text-transparent">
                        {word}
                      </span>
                    ) : index === 4 ? (
                      <span className="text-accent">{word}</span>
                    ) : (
                      word
                    )}
                  </motion.span>{" "}
                </Fragment>
              ))}
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-muted balance"
            >
              I&apos;m <span className="text-fg">Ashele Caleb Olusegun</span> — a frontend developer and
              UI/UX designer crafting clean, modern, responsive interfaces with real user experience
              at the centre. Let&apos;s build something that matters.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="/projects" variant="primary">
                Explore My Work
                <ArrowUpRight className="size-4" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="outline">
                Let&apos;s Collaborate
                <Sparkles className="size-3.5 text-accent" />
              </MagneticButton>
              <MagneticButton href="/cv" variant="ghost" className="!px-3">
                <Download className="size-4" />
                Download CV
              </MagneticButton>
            </motion.div>

            <div className="mt-14 grid max-w-lg grid-cols-2 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="mono-label !text-[9px]">{stat.label}</p>
                  <p className="mt-1.5 text-[13px] font-medium tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal card — the original site's signature detail, rebuilt */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="relative ml-auto w-full max-w-md lg:max-w-none"
            >
              <div className="glass overflow-hidden rounded-2xl shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)]">
                <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                  <span className="size-2 rounded-full bg-fg/20" />
                  <span className="size-2 rounded-full bg-fg/20" />
                  <span className="size-2 rounded-full bg-fg/20" />
                  <span className="ml-2 font-mono text-[10px] tracking-[0.12em] text-muted">
                    index.ts
                  </span>
                  <span className="ml-auto font-mono text-[9px] tracking-[0.16em] text-mint uppercase">
                    live
                  </span>
                </div>
                <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.85] text-muted">
                  <code>
                    <span className="text-accent">const</span>{" "}
                    <span className="text-fg">dev</span> = {"{"}
                    {"\n"}  name: <span className="text-mint">&quot;Ashele Caleb&quot;</span>,
                    {"\n"}  role: <span className="text-mint">&quot;Frontend&quot;</span>,
                    {"\n"}  design: <span className="text-mint">&quot;UI/UX&quot;</span>,
                    {"\n"}  stack: [<span className="text-mint">&quot;React&quot;</span>,{" "}
                    <span className="text-mint">&quot;Next.js&quot;</span>],
                    {"\n"}  learning: <span className="text-mint">&quot;Full-stack&quot;</span>,
                    {"\n"}  coffee: <span className="text-fg">Infinity</span>,
                    {"\n"}
                    {"}"}
                    <span className="caret ml-1 inline-block h-3 w-[6px] translate-y-0.5 bg-mint" />
                  </code>
                </pre>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line bg-surface/70 p-3.5 backdrop-blur-md">
                  <p className="mono-label !text-[8.5px]">Discipline</p>
                  <p className="mt-1 text-[12.5px] font-medium">Frontend + Design</p>
                </div>
                <div className="rounded-xl border border-accent/40 bg-accent/10 p-3.5 backdrop-blur-md">
                  <p className="mono-label !text-[8.5px] !text-fg/60">Status</p>
                  <p className="mt-1 text-[12.5px] font-medium">Open to projects</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-5">
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-muted transition-colors hover:text-fg"
          >
            <span className="grid size-7 place-items-center rounded-full border border-line transition-transform group-hover:translate-y-0.5">
              <ArrowDown className="size-3" />
            </span>
            Scroll
          </Link>
          <p className="hidden font-mono text-[10px] tracking-[0.24em] uppercase text-muted sm:block">
            01 — Index
          </p>
        </div>
      </div>
    </section>
  );
}
