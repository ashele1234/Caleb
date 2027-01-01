"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Testimonial } from "@/lib/content";
import { Field, PanelHeader, SaveBar, TextArea, Toggle } from "./ui";
import { useAdminSave } from "./useAdminSave";

const EMPTY: Testimonial = { id: "", name: "", role: "", quote: "", published: true };

export function TestimonialsPanel({ testimonials }: { testimonials: Testimonial[] }) {
  const [draft, setDraft] = useState<Testimonial | null>(null);
  const { saving, saved, error, save } = useAdminSave();

  const set = <K extends keyof Testimonial>(key: K, value: Testimonial[K]) =>
    setDraft((current) => (current ? { ...current, [key]: value } : current));

  if (draft) {
    return (
      <div className="space-y-5">
        <PanelHeader
          title={draft.id ? "Edit testimonial" : "New testimonial"}
          subtitle="Only publish real quotes from real collaborators."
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
          <Field label="Role / company" value={draft.role} onChange={(v) => set("role", v)} />
        </div>
        <TextArea label="Quote" rows={5} value={draft.quote} onChange={(v) => set("quote", v)} />
        <Toggle label="Published" checked={draft.published} onChange={(v) => set("published", v)} />
        <SaveBar
          saving={saving}
          saved={saved}
          error={error}
          onSave={async () => {
            const ok = await save({ resource: "testimonial", payload: draft, id: draft.id || undefined });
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
        title="Testimonials"
        subtitle={
          testimonials.length
            ? `${testimonials.length} saved`
            : "None yet — the public section shows an honest empty state until you add one."
        }
        action={
          <button
            type="button"
            onClick={() => setDraft({ ...EMPTY })}
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-[12px] font-medium text-bg"
          >
            <Plus className="size-3.5" /> New testimonial
          </button>
        }
      />

      <ul className="divide-y divide-line">
        {testimonials.map((item) => (
          <li key={item.id} className="flex items-start gap-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-medium">
                {item.name} <span className="text-muted">· {item.role}</span>
              </p>
              <p className="mt-0.5 line-clamp-2 text-[11.5px] text-muted">{item.quote}</p>
            </div>
            <button
              type="button"
              onClick={() => setDraft(item)}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:text-fg"
              aria-label={`Edit ${item.name}`}
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm("Delete this testimonial?")) return;
                await save({ resource: "testimonial", action: "delete", id: item.id });
              }}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:border-red-500/50 hover:text-red-400"
              aria-label="Delete testimonial"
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
