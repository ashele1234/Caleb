import type { Metadata } from "next";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectGrid } from "@/components/sections/ProjectGrid";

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
    <>
      <PageHeader
        label="Projects"
        title={
          <>
            Things I&apos;ve
            <br />
            <span className="text-muted">actually shipped.</span>
          </>
        }
        intro="Real builds with real links. Each one has a case study covering the thinking, the constraints and what I would do differently."
        meta={[
          { label: "Projects", value: String(projects.length).padStart(2, "0") },
          { label: "Categories", value: String(new Set(projects.map((p) => p.category)).size) },
          { label: "Live demos", value: String(projects.filter((p) => p.liveUrl).length) },
          { label: "Open source", value: String(projects.filter((p) => p.repoUrl).length) },
        ]}
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8">
        <ProjectGrid projects={projects} />
      </section>
    </>
  );
}
