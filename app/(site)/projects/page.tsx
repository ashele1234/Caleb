import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work by Caleb — web apps, fintech interfaces, e-commerce storefronts and portfolio builds, each with a live demo.",
};

export default async function ProjectsPage() {
  const db = await readDb();
  const projects = [...db.projects].sort((a, b) => a.order - b.order);

  return (
    <section className="relative px-5 pt-28 pb-24 sm:px-8 md:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(700px at 50% 0%, rgba(124, 58, 237, 0.10), transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
          Featured Projects
        </span>
        <h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl">
          Some things <span className="text-[#a855f7]">I&apos;ve built</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50">
          Real builds with real links — each one has a case study covering the thinking, the
          constraints and what I would do differently.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/20 to-transparent opacity-80" />
                {project.liveUrl && (
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0d0d0d]/70 text-white/60 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-white">{project.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
                  {project.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-white/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
