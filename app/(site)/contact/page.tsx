import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or ask a question — reach Caleb by email, LinkedIn or GitHub, or use the contact form.",
};

export default async function ContactPage() {
  const { profile } = await readDb();

  return (
    <>
      <PageHeader
        label="Contact"
        title={
          <>
            Let&apos;s build
            <br />
            <span className="text-muted">something good.</span>
          </>
        }
        intro="Tell me what you are working on. Clear briefs get a clear answer — usually within a day or two."
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-8">
            <Reveal>
              <div className="rounded-2xl border border-line bg-surface/40 p-6">
                <div className="flex items-center gap-2">
                  <span className="pulse-dot size-1.5 rounded-full bg-mint" />
                  <span className="mono-label !text-[9.5px]">
                    {profile.availability ? "Available for work" : "Currently engaged"}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  {profile.availabilityNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="space-y-4">
                <p className="mono-label">Direct</p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    <Mail className="size-3.5" /> Email me
                  </a>
                  <CopyEmail email={profile.email} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-3">
                <p className="mono-label">Elsewhere</p>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between rounded-xl border border-line px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-surface"
                >
                  <span className="inline-flex items-center gap-3 text-[13.5px]">
                    <Linkedin className="size-4 text-muted" /> LinkedIn
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between rounded-xl border border-line px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-surface"
                >
                  <span className="inline-flex items-center gap-3 text-[13.5px]">
                    <Github className="size-4 text-muted" /> GitHub
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <div className="flex items-center justify-between rounded-xl border border-line px-4 py-3.5">
                  <span className="inline-flex items-center gap-3 text-[13.5px]">
                    <MapPin className="size-4 text-muted" /> {profile.location}
                  </span>
                  <span className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted">
                    WAT
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-[12.5px] leading-relaxed text-muted">
                Prefer a quick question? Use{" "}
                <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[10.5px]">
                  ⌘K
                </span>{" "}
                anywhere on the site to ask the assistant.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-surface/30 p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
