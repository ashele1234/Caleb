"use client";

import { useState } from "react";
import type { SkillGroup } from "@/lib/content";
import { Field, PanelHeader, SaveBar, TextArea } from "./ui";
import { useAdminSave } from "./useAdminSave";

export function SkillsPanel({ skillGroups }: { skillGroups: SkillGroup[] }) {
  const [draft, setDraft] = useState<SkillGroup[]>(skillGroups);
  const { saving, saved, error, save } = useAdminSave();

  const update = (id: string, patch: Partial<SkillGroup>) =>
    setDraft((current) => current.map((group) => (group.id === id ? { ...group, ...patch } : group)));

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Skills"
        subtitle="Groups and the technologies inside them. Deliberately no proficiency percentages."
      />

      <div className="space-y-4">
        {draft.map((group) => (
          <div key={group.id} className="rounded-xl border border-line p-4">
            <div className="grid gap-3 sm:grid-cols-[200px_1fr]">
              <Field label="Group" value={group.title} onChange={(v) => update(group.id, { title: v })} />
              <Field
                label="Skills (comma separated)"
                value={group.skills.map((skill) => skill.name).join(", ")}
                onChange={(v) =>
                  update(group.id, {
                    skills: v
                      .split(",")
                      .map((name) => name.trim())
                      .filter(Boolean)
                      .map((name) => ({
                        name,
                        abbr: name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2) || name.slice(0, 2),
                      })),
                  })
                }
              />
            </div>
            <div className="mt-3">
              <TextArea
                label="Blurb"
                rows={2}
                value={group.blurb}
                onChange={(v) => update(group.id, { blurb: v })}
              />
            </div>
          </div>
        ))}
      </div>

      <SaveBar
        saving={saving}
        saved={saved}
        error={error}
        onSave={() => save({ resource: "skills", payload: { skillGroups: draft } })}
      />
    </div>
  );
}
