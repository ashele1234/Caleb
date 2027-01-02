import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { readDb } from "@/lib/store";
import { TypingWord } from "@/components/site/TypingWord";
import { ScrollCue } from "@/components/site/ScrollCue";
import { HeroPortrait } from "@/components/site/HeroPortrait";
import { HeroCodeCard } from "@/components/site/HeroCodeCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile } = await readDb();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pt-16 sm:px-8 md:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(600px at 0px 0px, rgba(124, 58, 237, 0.08), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 left-1/4 z-0 h-[500px] w-[500px] rounded-full bg-[#7c3aed]/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-1/4 z-0 h-[400px] w-[400px] rounded-full bg-[#a855f7]/8 blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 py-20 lg:flex-row">
        {/* ---------------------------------------------------------------- */}
        {/* Intro                                                             */}
        {/* ---------------------------------------------------------------- */}
        <Stagger className="order-2 flex flex-1 flex-col lg:order-1" stagger={0.08} delay={0.1}>
          <StaggerItem className="mb-6 flex w-fit items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-xs font-medium text-white/70">Available for work</span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mb-4 text-5xl leading-[1.05] font-black text-white sm:text-6xl md:text-7xl">
              Building digital
              <br />
              experiences that
              <br />
              <span className="bg-gradient-to-r from-[#7c3aed] to-[#c084fc] bg-clip-text text-transparent">
                <TypingWord />
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-8 max-w-md text-base leading-relaxed text-white/50">
              I&apos;m a Frontend Developer who loves crafting clean, modern and responsive websites
              with great user experiences. Let&apos;s build something amazing together.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mb-10 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#7c3aed]/30"
              >
                View My Work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/cv"
                className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-white/60 transition-all duration-300 hover:border-white/20 hover:text-white"
              >
                Download CV
                <Download className="size-4" />
              </Link>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-3 text-xs tracking-[0.2em] text-white/20 uppercase">Let&apos;s Connect</p>
            <div className="flex items-center gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-white/40 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/20 hover:text-white"
              >
                <Github className="size-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-white/40 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/20 hover:text-white"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-white/40 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/20 hover:text-white"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </StaggerItem>
        </Stagger>

        <HeroPortrait photo={profile.photo} name={profile.name} />
        <HeroCodeCard />
      </div>

      <ScrollCue />
    </section>
  );
}
