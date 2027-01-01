import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ashele Caleb Olusegun — a frontend developer and UI/UX designer from Nigeria building modern, responsive digital products.",
};

const WHAT_I_DO = [
  {
    title: "Frontend development",
    body: "Building pixel-precise, responsive and interactive interfaces with React, Next.js and Tailwind CSS.",
  },
  {
    title: "UI/UX implementation",
    body: "Turning design intent into working product — hierarchy, spacing, states and the details in between.",
  },
  {
    title: "Performance & accessibility",
    body: "Writing lean code that loads fast, reads clearly and works for keyboards, screen readers and slow networks.",
  },
];

export default async function AboutPage() {
  const { profile } = await readDb();

  return (
    <>
      <PageHeader
        label="About me"
        title={
          <>
            Crafting clean code
            <br />
            <span className="text-muted">&amp; seamless experiences.</span>
          </>
        }
        intro="I specialise in building modern web applications with React, Tailwind CSS and JavaScript. I focus on writing clean, maintainable code and delivering exceptional user experiences."
        meta={[
          { label: "Name", value: profile.name },
          { label: "Location", value: profile.location },
          { label: "Discipline", value: "Frontend + Design" },
          { label: "Email", value: profile.email },
        ]}
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <Image
                src={profile.photo}
                alt={`${profile.professionalName} — portrait`}
                width={900}
                height={1100}
                priority
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
                <div className="rounded-xl border border-line bg-bg/70 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="mono-label !text-[8.5px]">Currently</p>
                  <p className="mt-0.5 text-[12.5px] font-medium">Frontend Developer</p>
                </div>
                <div className="rounded-xl border border-accent/40 bg-accent/15 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="mono-label !text-[8.5px] !text-fg/70">Studying</p>
                  <p className="mt-0.5 text-[12.5px] font-medium">Full-stack engineering</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-5">
              <p className="mono-label">The short version</p>
              <p className="text-[17px] leading-relaxed tracking-tight balance">{profile.intro}</p>
              {profile.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14.5px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton href="/cv" variant="outline">
                  <Download className="size-4" /> Download CV
                </MagneticButton>
                <MagneticButton href="/contact" variant="ghost" className="!px-3">
                  Get in touch <ArrowUpRight className="size-3.5" />
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
        <Reveal>
          <figure className="relative overflow-hidden rounded-3xl border border-line bg-surface/50 px-6 py-14 sm:px-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{ background: "radial-gradient(700px circle at 20% 0%, var(--glow), transparent 70%)" }}
            />
            <p className="mono-label relative">Philosophy</p>
            <blockquote className="headline relative mt-6 max-w-4xl text-[clamp(1.35rem,3vw,2.4rem)]">
              “{profile.philosophy}”
            </blockquote>
          </figure>
        </Reveal>
      </section>

      {/* What I do */}
      <section className="border-y border-line bg-surface/30">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHeading
              label="What I do"
              title={
                <>
                  Three things,
                  <br />
                  <span className="text-muted">done properly.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {WHAT_I_DO.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-bg p-7 transition-colors hover:bg-surface">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-[16px] font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              label="Approach"
              title={
                <>
                  How I solve
                  <br />
                  <span className="text-muted">the problem.</span>
                </>
              }
              intro="A short, repeatable process — because good outcomes are rarely accidental."
            />
          </Reveal>
          <ol className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
            {profile.approach.map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <li className="flex gap-5 bg-bg p-6 transition-colors hover:bg-surface">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[14px] leading-relaxed">{step}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line bg-surface/30">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHeading label="Values" title="What I hold to." />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {profile.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.04}>
                <div className="h-full bg-bg p-7 transition-colors hover:bg-surface">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[15px] font-semibold tracking-tight">{value.title}</h3>
                    <span className="size-1.5 rounded-full bg-mint" aria-hidden />
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
