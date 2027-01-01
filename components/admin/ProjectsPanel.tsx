"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Project } from "@/lib/content";
import { Field, ImageUploader, PanelHeader, SaveBar, TextArea, Toggle } from "./ui";
import { useAdminSave } from "./useAdminSave";

const EMPTY: Project = {
  id: "",
  slug: "",
  name: "",
  tagline: "",
  description: "",
  story: "",
  category: "Web App",
  tech: [],
  image: "/images/project-placeholder.jpg",
  liveUrl: null,
  repoUrl: null,
  featured: false,
  order: 99,
  year: String(new Date().getFullYear()),
};

export function ProjectsPanel({ projects }: { projects: Project[] }) {
  const [draft, setDraft] = useState<Project | null>(null);
  const { saving, saved, error, save } = useAdminSave();

  const set = <K extends keyof Project>(key: K, value: Project[K]) =>
    setDraft((current) => (current ? { ...current, [key]: value } : current));

  if (draft) {
    return (
      <div className="space-y-5">
        <PanelHeader
          title={draft.id ? `Edit — ${draft.name || "untitled"}` : "New project"}
          subtitle="Everything here appears on the public projects page immediately."
          action={
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="rounded-full border border-line px-3.5 py-2 text-[12px] text-muted hover:text-fg"
            >
              Back to list
            </button>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" value={draft.name} onChange={(v) => set("name", v)} />
          <Field
            label="Slug"
            value={draft.slug}
            onChange={(v) => set("slug", v)}
            hint="Leave blank to generate from the name."
          />
          <Field label="Category" value={draft.category} onChange={(v) => set("category", v)} />
          <Field label="Year" value={draft.year || ""} onChange={(v) => set("year", v)} />
          <Field label="Order" type="number" value={draft.order} onChange={(v) => set("order", Number(v) || 1)} />
          <Field
            label="Tech (comma separated)"
            value={draft.tech.join(", ")}
            onChange={(v) => set("tech", v.split(",").map((t) => t.trim()).filter(Boolean))}
          />
          <Field label="Live URL" value={draft.liveUrl || ""} onChange={(v) => set("liveUrl", v || null)} />
          <Field label="Repository URL" value={draft.repoUrl || ""} onChange={(v) => set("repoUrl", v || null)} />
        </div>

        <Field label="Tagline" value={draft.tagline} onChange={(v) => set("tagline", v)} />
        <TextArea label="Description" rows={3} value={draft.description} onChange={(v) => set("description", v)} />
        <TextArea
          label="Case study"
          rows={8}
          value={draft.story || ""}
          onChange={(v) => set("story", v)}
          hint="One paragraph per line."
        />
        <ImageUploader value={draft.image} onChange={(v) => set("image", v)} />

        <Toggle label="Featured on the home page" checked={draft.featured} onChange={(v) => set("featured", v)} />

        <SaveBar
          saving={saving}
          saved={saved}
          error={error}
          onSave={async () => {
            const ok = await save({ resource: "project", payload: draft, id: draft.id || undefined });
            if (ok) setDraft(null);
          }}
          onCancel={() => setDraft(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Projects"
        subtitle={`${projects.length} project${projects.length === 1 ? "" : "s"} published`}
        action={
          <button
            type="button"
            onClick={() => setDraft({ ...EMPTY, order: projects.length + 1 })}
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-[12px] font-medium text-bg"
          >
            <Plus className="size-3.5" /> New project
          </button>
        }
      />

      <ul className="divide-y divide-line">
        {projects.map((project) => (
          <li key={project.id} className="flex items-center gap-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt=""
              className="size-12 shrink-0 rounded-lg border border-line object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-[13.5px] font-medium">{project.name}</p>
                {project.featured && (
                  <span className="rounded-full border border-mint/40 px-1.5 py-0.5 font-mono text-[8.5px] tracking-[0.1em] uppercase text-mint">
                    featured
                  </span>
                )}
              </div>
              <p className="truncate text-[11.5px] text-muted">
                {project.category} · {project.tech.join(", ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDraft(project)}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:text-fg"
              aria-label={`Edit ${project.name}`}
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm(`Delete “${project.name}”? This cannot be undone.`)) return;
                await save({ resource: "project", action: "delete", id: project.id });
              }}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:border-red-500/50 hover:text-red-400"
              aria-label={`Delete ${project.name}`}
            >
              <Trash2 className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>

      {error && <p className="text-[11.5px] text-red-400">{error}</p>}
    </div>
  );
}
