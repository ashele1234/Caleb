"use client";

import { useState } from "react";
import type { Profile } from "@/lib/content";
import { Field, ImageUploader, PanelHeader, SaveBar, TextArea, Toggle } from "./ui";
import { useAdminSave } from "./useAdminSave";

export function ProfilePanel({ profile }: { profile: Profile }) {
  const [draft, setDraft] = useState<Profile>(profile);
  const { saving, saved, error, save } = useAdminSave();

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-5">
      <PanelHeader title="Profile" subtitle="Biography, availability and social links." />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" value={draft.name} onChange={(v) => set("name", v)} />
        <Field label="Professional name" value={draft.professionalName} onChange={(v) => set("professionalName", v)} />
        <Field label="Brand" value={draft.brand} onChange={(v) => set("brand", v)} />
        <Field label="Role" value={draft.role} onChange={(v) => set("role", v)} />
        <Field label="Location" value={draft.location} onChange={(v) => set("location", v)} />
        <Field label="Email" value={draft.email} onChange={(v) => set("email", v)} />
        <Field
          label="GitHub URL"
          value={draft.socials.github}
          onChange={(v) => set("socials", { ...draft.socials, github: v })}
        />
        <Field
          label="LinkedIn URL"
          value={draft.socials.linkedin}
          onChange={(v) => set("socials", { ...draft.socials, linkedin: v })}
        />
      </div>

      <TextArea label="Introduction" rows={3} value={draft.intro} onChange={(v) => set("intro", v)} />
      <TextArea label="Philosophy" rows={3} value={draft.philosophy} onChange={(v) => set("philosophy", v)} />
      <TextArea
        label="Story (one paragraph per line)"
        rows={8}
        value={draft.story.join("\n")}
        onChange={(v) => set("story", v.split("\n").filter((line) => line.trim().length > 0))}
      />
      <TextArea
        label="Approach (one step per line)"
        rows={5}
        value={draft.approach.join("\n")}
        onChange={(v) => set("approach", v.split("\n").filter((line) => line.trim().length > 0))}
      />

      <ImageUploader value={draft.photo} onChange={(v) => set("photo", v)} />

      <div className="flex flex-wrap items-center gap-3">
        <Toggle
          label="Available for work"
          checked={draft.availability}
          onChange={(v) => set("availability", v)}
        />
        <Field
          label="Availability note"
          value={draft.availabilityNote}
          onChange={(v) => set("availabilityNote", v)}
          className="min-w-[260px] flex-1"
        />
      </div>

      <SaveBar
        saving={saving}
        saved={saved}
        error={error}
        onSave={() => save({ resource: "profile", payload: draft as unknown as Record<string, unknown> })}
      />
    </div>
  );
}
