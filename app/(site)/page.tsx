import Link from "next/link";
import { ArrowUpRight, Code2, Layers, MonitorSmartphone, Zap } from "lucide-react";
import { readDb } from "@/lib/store";
import { Hero } from "@/components/sections/Hero";
import { TechTicker } from "@/components/sections/TechTicker";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamic = "force-dynamic";

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Interface engineering",
    body: "Component-driven front-ends in React and Next.js that stay maintainable past the first release.",
  },
  {
    icon: Layers,
    title: "Design systems",
    body: "Tokens, primitives and layout rules that make a product feel like one product.",
  },
  {
    icon: Zap,
    title: "Motion & 3D",
    body: "Framer Motion, GSAP and Three.js used for meaning — never as a substitute for content.",
  },
  {
    icon: MonitorSmartphone,
    title: "Performance",
    body: "Fast first paint, sensible bundles and interfaces that hold up on a mid-range phone.",
  },
];

export default async function HomePage() {
  const db = await readDb();
  const featured = [...db.projects].sort((a, b) => a.order - b.order).filter((p) => p.featured).slice(0, 4);
  const journey = db.journey.slice(0, 3);

  return (
    <>
      <Hero profile={db.profile} />
      <TechTicker />

      {/* ---------------------------------------------------------------- */}
      {/* Featured work                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="work" className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              label="Selected work"
              title={
                <>
                  Some things
                  <br />
                  <span className="text-muted">I&apos;ve built.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              View all projects
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className={index === 0 ? "md:col-span-2" : ""}>
              <ProjectCard project={project} index={index} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Capabilities                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/30">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHeading
              label="What I do"
              title={
                <>
                  Four disciplines,
                  <br />
                  <span className="text-muted">one standard.</span>
                </>
              }
              intro="Design and engineering are the same discipline seen from two angles. I work across both."
            />
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group h-full bg-bg p-7 transition-colors hover:bg-surface">
                  <item.icon className="size-5 text-accent" />
                  <h3 className="mt-6 text-[15px] font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{item.body}</p>
                  <span className="mt-6 block font-mono text-[9.5px] tracking-[0.2em] text-muted/60 uppercase">
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Services                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
        <Reveal>
          <SectionHeading
            label="Services"
            title={
              <>
                How we could
                <br />
                <span className="text-muted">work together.</span>
              </>
            }
            intro="Clear scope, honest timelines, and a build that is yours to maintain afterwards."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {db.services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.04}>
              <div className="group h-full rounded-2xl border border-line bg-surface/40 p-6 transition-colors hover:border-line-strong hover:bg-surface">
                <div className="flex items-start justify-between">
                  <h3 className="text-[15px] font-semibold tracking-tight">{service.title}</h3>
                  <span className="font-mono text-[9.5px] tracking-[0.18em] text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{service.blurb}</p>
                <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-[12px] text-muted">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Journey preview                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/30">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <SectionHeading
                label="Journey"
                title={
                  <>
                    Still becoming.
                    <br />
                    <span className="text-muted">On purpose.</span>
                  </>
                }
                intro="From a first blank HTML file to owning products end to end — the path matters as much as the output."
              />
              <div className="mt-8">
                <MagneticButton href="/journey" variant="outline">
                  Read the full journey
                  <ArrowUpRight className="size-3.5" />
                </MagneticButton>
              </div>
            </Reveal>

            <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
              {journey.map((step, index) => (
                <Reveal key={step.id} delay={index * 0.06}>
                  <div className="group bg-bg p-6 transition-colors hover:bg-surface">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-accent">
                        {step.phase}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[15.5px] font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Testimonials                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8">
        <Reveal>
          <SectionHeading label="Testimonials" title="What collaborators say." align="left" />
        </Reveal>
        <div className="mt-10">
          <TestimonialCarousel testimonials={db.testimonials} />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 px-6 py-16 text-center sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(600px circle at 50% 0%, var(--glow), transparent 70%)",
              }}
            />
            <p className="mono-label relative">Availability</p>
            <h2 className="headline relative mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">
              Let&apos;s make something
              <br />
              <span className="text-accent">worth showing.</span>
            </h2>
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton href="/contact">
                Start a project <ArrowUpRight className="size-4" />
              </MagneticButton>
              <MagneticButton href="/projects" variant="outline">
                See the work
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
