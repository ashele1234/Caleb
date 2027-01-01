import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkillOrbit } from "@/components/sections/SkillOrbit";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The technologies Caleb works with — frontend, backend, design and tooling. No invented proficiency scores, just the stack in practice.",
};

export default async function SkillsPage() {
  const { skillGroups } = await readDb();

  return (
    <>
      <PageHeader
        label="Skills"
        title={
          <>
            Technologies
            <br />
            <span className="text-muted">I work with.</span>
          </>
        }
        intro="Modern tools used to build fast, scalable and beautiful web applications. Grouped by where they sit in the process — not scored with invented percentages."
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SkillOrbit groups={skillGroups} />
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.05}>
                <div className="h-full bg-bg p-6 transition-colors hover:bg-surface">
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-[14.5px] font-semibold tracking-tight">{group.title}</h2>
                    <span className="font-mono text-[9px] tracking-[0.18em] text-muted">
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{group.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-full border border-line px-2 py-0.5 font-mono text-[9.5px] tracking-[0.06em] text-muted uppercase"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
        <Reveal>
          <SectionHeading
            label="In practice"
            title={
              <>
                How the stack
                <br />
                <span className="text-muted">shows up in the work.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.04}>
              <div className="grid gap-4 bg-bg p-6 sm:grid-cols-[220px_1fr] sm:items-baseline sm:p-8">
                <div>
                  <span className="font-mono text-[9.5px] tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1.5 text-[16px] font-semibold tracking-tight">{group.title}</h3>
                </div>
                <p className="text-[14px] leading-relaxed text-muted">{group.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/40 p-6">
            <p className="max-w-lg text-[13.5px] leading-relaxed text-muted">
              Learning is continuous here — the current focus is backend engineering: data modelling,
              authentication and API design.
            </p>
            <MagneticButton href="/journey" variant="outline">
              See the journey <ArrowUpRight className="size-3.5" />
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
