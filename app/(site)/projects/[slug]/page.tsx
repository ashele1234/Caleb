import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { readDb } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const project = db.projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.tagline || project.description,
    openGraph: {
      title: `${project.name} · Code With Caleb`,
      description: project.tagline || project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const db = await readDb();
  const ordered = [...db.projects].sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = ordered[index];
  const next = ordered[(index + 1) % ordered.length];
  const paragraphs = (project.story || project.description).split("\n").filter(Boolean);

  return (
    <article>
      <header className="mx-auto w-full max-w-[1440px] px-5 pt-32 pb-10 sm:px-8 sm:pt-40">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5" /> All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] uppercase">
            {project.category}
          </span>
          {project.year && (
            <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted">
              {project.year}
            </span>
          )}
        </div>

        <h1 className="display mt-6 max-w-4xl text-[clamp(2.2rem,6vw,5rem)]">{project.name}</h1>
        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted balance">
          {project.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <MagneticButton href={project.liveUrl} external>
              Visit live site <ArrowUpRight className="size-4" />
            </MagneticButton>
          )}
          {project.repoUrl && (
            <MagneticButton href={project.repoUrl} external variant="outline">
              <Github className="size-4" /> Source
            </MagneticButton>
          )}
        </div>
      </header>

      <Reveal>
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line">
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="max-w-2xl text-[15px] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface/40 p-6">
              <p className="mono-label">Stack</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] tracking-[0.08em] uppercase text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface/40 p-6">
              <p className="mono-label">Category</p>
              <p className="mt-2 text-[14px] font-medium">{project.category}</p>
              {project.year && (
                <>
                  <p className="mono-label mt-5">Year</p>
                  <p className="mt-2 text-[14px] font-medium">{project.year}</p>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line">
        <Link
          href={`/projects/${next.slug}`}
          className="group mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-12 sm:px-8"
        >
          <div>
            <p className="mono-label">Next project</p>
            <p className="headline mt-3 text-[clamp(1.5rem,3.4vw,2.6rem)] transition-colors group-hover:text-accent">
              {next.name}
            </p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
            <ArrowUpRight className="size-5" />
          </span>
        </Link>
      </section>
    </article>
  );
}
