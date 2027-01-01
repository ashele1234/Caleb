import type { Metadata } from "next";
import Link from "next/link";
import { readDb } from "@/lib/store";
import { PrintButton } from "@/components/ui/PrintButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CV",
  description: "Ashele Caleb Olusegun — curriculum vitae.",
  robots: { index: false, follow: false },
};

export default async function CvPage() {
  const db = await readDb();
  const { profile } = db;
  const projects = [...db.projects].sort((a, b) => a.order - b.order).slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-[900px] px-5 pt-32 pb-24 sm:px-8 sm:pt-40">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/about"
          className="no-print font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-fg"
        >
          ← Back to about
        </Link>
        <PrintButton />
      </div>

      <article className="rounded-2xl border border-line bg-surface/30 p-8 sm:p-12">
        <header className="border-b border-line pb-6">
          <h1 className="headline text-[clamp(1.8rem,4vw,2.8rem)]">{profile.name}</h1>
          <p className="mt-2 text-[14px] text-muted">{profile.role}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10.5px] tracking-[0.1em] uppercase text-muted">
            <span>{profile.location}</span>
            <span>{profile.email}</span>
            <a href={profile.socials.github} className="hover:text-fg">
              GitHub
            </a>
            <a href={profile.socials.linkedin} className="hover:text-fg">
              LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-7">
          <h2 className="mono-label">Profile</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">{profile.intro}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">{profile.story[0]}</p>
        </section>

        <section className="mt-8">
          <h2 className="mono-label">Skills</h2>
          <dl className="mt-3 space-y-2">
            {db.skillGroups.map((group) => (
              <div key={group.id} className="grid gap-1 sm:grid-cols-[140px_1fr]">
                <dt className="text-[13px] font-medium">{group.title}</dt>
                <dd className="text-[13px] text-muted">
                  {group.skills.map((skill) => skill.name).join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="mono-label">Selected projects</h2>
          <ul className="mt-3 space-y-4">
            {projects.map((project) => (
              <li key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[14px] font-semibold">{project.name}</h3>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
                    {project.category}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{project.description}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.08em] uppercase text-muted/80">
                  {project.tech.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="mono-label">Journey</h2>
          <ol className="mt-3 space-y-2">
            {db.journey.map((step) => (
              <li key={step.id} className="text-[13px] text-muted">
                <span className="font-medium text-fg">{step.title}.</span> {step.body}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8">
          <h2 className="mono-label">Services</h2>
          <p className="mt-3 text-[13px] text-muted">
            {db.services.map((service) => service.title).join(" · ")}
          </p>
        </section>
      </article>
    </div>
  );
}
