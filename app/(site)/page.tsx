import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { readDb } from "@/lib/store";
import { TypingWord } from "@/components/site/TypingWord";
import { ScrollCue } from "@/components/site/ScrollCue";

export const dynamic = "force-dynamic";

const CODE_SKILLS = [
  { name: "HTML5", filled: 5 },
  { name: "CSS3", filled: 4 },
  { name: "JavaScript", filled: 5 },
  { name: "React", filled: 5 },
  { name: "Tailwind", filled: 5 },
];

const CODE_LINES = [
  { key: "name:", value: '"Ashele"', color: "#f7df1e" },
  { key: "role:", value: '"Frontend"', color: "#61dafb" },
  { key: "skills:", value: "[ ... ]", color: "#4ade80" },
  { key: "coffee:", value: "Infinity", color: "#fb923c" },
];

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
        <div className="order-2 flex flex-1 flex-col lg:order-1">
          <div className="mb-6 flex w-fit items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-xs font-medium text-white/70">Available for work</span>
            </div>
          </div>

          <h1 className="mb-4 text-5xl leading-[1.05] font-black text-white sm:text-6xl md:text-7xl">
            Building digital
            <br />
            experiences that
            <br />
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#c084fc] bg-clip-text text-transparent">
              <TypingWord />
            </span>
          </h1>

          <p className="mb-8 max-w-md text-base leading-relaxed text-white/50">
            I&apos;m a Frontend Developer who loves crafting clean, modern and responsive websites
            with great user experiences. Let&apos;s build something amazing together.
          </p>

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

          <div>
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
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Portrait                                                          */}
        {/* ---------------------------------------------------------------- */}
        <div className="relative order-1 flex-shrink-0 lg:order-2">
          <div className="relative w-[260px] sm:w-[300px] md:w-[320px]">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#7c3aed]/30 via-transparent to-[#a855f7]/20 blur-2xl" />
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#7c3aed]/50 to-[#a855f7]/30" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={profile.name}
              className="relative aspect-[3/4] w-full rounded-3xl object-cover"
              style={{ filter: "grayscale(0.3) contrast(1.1)" }}
            />
            <div className="absolute top-12 -left-6 rounded-2xl border border-white/10 bg-[#111]/90 px-4 py-2.5 shadow-xl backdrop-blur">
              <p className="text-xs font-bold text-white">React Developer</p>
              <p className="text-[10px] text-white/40">2+ Years Exp.</p>
            </div>
            <div className="absolute -right-6 bottom-16 rounded-2xl border border-[#7c3aed]/30 bg-[#7c3aed]/90 px-4 py-2.5 shadow-xl backdrop-blur">
              <p className="text-xs font-bold text-white">15+ Projects</p>
              <p className="text-[10px] text-white/70">Delivered</p>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Code card                                                         */}
        {/* ---------------------------------------------------------------- */}
        <div className="order-3 flex flex-1 justify-end">
          <div className="w-full max-w-[220px] overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f0f] shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#161616] px-4 py-2.5">
              <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-auto text-[10px] text-white/20">index.jsx</span>
            </div>
            <div className="p-4">
              <p className="mb-0.5 text-xs text-[#a855f7]">const dev = {"{"}</p>
              {CODE_LINES.map((line) => (
                <div key={line.key} className="flex items-center py-0.5 pl-4">
                  <span className="mr-1 text-xs text-white/40">{line.key}</span>
                  <span className="font-mono text-xs" style={{ color: line.color }}>
                    {line.value}
                  </span>
                </div>
              ))}
              <p className="mt-0.5 text-xs text-[#a855f7]">{"}"}</p>

              <div className="mt-3 border-t border-white/5 pt-3">
                {CODE_SKILLS.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between py-1">
                    <span className="text-[10px] text-white/50">{skill.name}</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span
                          key={index}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            background:
                              index < skill.filled ? "#7c3aed" : "rgba(255, 255, 255, 0.1)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}
