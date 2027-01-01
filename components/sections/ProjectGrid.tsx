"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );
  const [filter, setFilter] = useState("All");

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
        {categories.map((category) => {
          const active = filter === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(category)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] transition-colors",
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {category}
              <span
                className={cn(
                  "font-mono text-[9.5px]",
                  active ? "text-bg/60" : "text-muted/60",
                )}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} priority={index < 2} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-12 text-center text-[14px] text-muted">Nothing in this category yet.</p>
      )}
    </div>
  );
}
