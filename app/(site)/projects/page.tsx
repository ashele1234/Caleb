import type { Metadata } from "next";
import { readDb } from "@/lib/store";
import { ProjectCardGrid } from "@/components/site/ProjectCardGrid";
import { Reveal } from "@/components/ui/Reveal";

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
        <Reveal>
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
        </Reveal>

        <ProjectCardGrid projects={projects} />
      </div>
    </section>
  );
}
