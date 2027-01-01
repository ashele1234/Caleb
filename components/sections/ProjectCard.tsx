"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  priority = false,
  index = 0,
}: {
  project: Project;
  priority?: boolean;
  index?: number;
}) {
  return (
    <article className="group relative">
      <TiltCard className="rounded-2xl">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
          <Link
            href={`/projects/${project.slug}`}
            className="relative block aspect-[4/3] overflow-hidden"
            aria-label={`${project.name} — view case study`}
          >
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              priority={priority}
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
            <div className="absolute inset-0 bg-accent/0 transition-colors duration-500 group-hover:bg-accent/10" />

            <span className="absolute top-3 left-3 rounded-full border border-line-strong bg-bg/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] uppercase backdrop-blur-md">
              {project.category}
            </span>
            <span className="absolute top-3 right-3 font-mono text-[9px] tracking-[0.18em] text-fg/60 uppercase">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3 py-1.5 text-[11.5px] font-medium text-bg">
                View case study <ArrowUpRight className="size-3" />
              </span>
            </div>
          </Link>

          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[17px] font-semibold tracking-tight">
                  <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
                  {project.tagline || project.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {project.tech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line px-2 py-0.5 font-mono text-[9.5px] tracking-[0.08em] text-muted uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-line pt-3.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={cn(
                    "inline-flex items-center gap-1 text-[12px] font-medium text-fg",
                    "hover:text-accent",
                  )}
                >
                  Live demo <ArrowUpRight className="size-3" />
                </a>
              ) : (
                <span className="text-[12px] text-muted">Private build</span>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-[12px] text-muted hover:text-fg"
                >
                  <Github className="size-3.5" /> Code
                </a>
              )}
              <Link
                href={`/projects/${project.slug}`}
                className="ml-auto font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted transition-colors hover:text-fg"
              >
                Case study
              </Link>
            </div>
          </div>
        </div>
      </TiltCard>
    </article>
  );
}
