"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { BlogPost } from "@/lib/content";
import { Field, PanelHeader, SaveBar, TextArea, Toggle } from "./ui";
import { useAdminSave } from "./useAdminSave";
import { formatDate } from "@/lib/utils";

const EMPTY: BlogPost = {
  id: "",
  slug: "",
  title: "",
  excerpt: "",
  body: "",
  category: "Engineering",
  tags: [],
  publishedAt: new Date().toISOString().slice(0, 10),
  published: true,
};

export function PostsPanel({ posts }: { posts: BlogPost[] }) {
  const [draft, setDraft] = useState<BlogPost | null>(null);
  const { saving, saved, error, save } = useAdminSave();

  const set = <K extends keyof BlogPost>(key: K, value: BlogPost[K]) =>
    setDraft((current) => (current ? { ...current, [key]: value } : current));

  if (draft) {
    return (
      <div className="space-y-5">
        <PanelHeader
          title={draft.id ? "Edit insight" : "New insight"}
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
          <Field label="Title" value={draft.title} onChange={(v) => set("title", v)} />
          <Field label="Slug" value={draft.slug} onChange={(v) => set("slug", v)} hint="Blank = generated." />
          <Field label="Category" value={draft.category} onChange={(v) => set("category", v)} />
          <Field label="Published on" type="date" value={draft.publishedAt} onChange={(v) => set("publishedAt", v)} />
        </div>

        <Field
          label="Tags (comma separated)"
          value={draft.tags.join(", ")}
          onChange={(v) => set("tags", v.split(",").map((t) => t.trim()).filter(Boolean))}
        />
        <TextArea label="Excerpt" rows={2} value={draft.excerpt} onChange={(v) => set("excerpt", v)} />
        <TextArea
          label="Body"
          rows={12}
          value={draft.body}
          onChange={(v) => set("body", v)}
          hint="Plain paragraphs, blank line between them. Use ## for a heading and - for a bullet."
        />
        <Toggle label="Published" checked={draft.published} onChange={(v) => set("published", v)} />

        <SaveBar
          saving={saving}
          saved={saved}
          error={error}
          onSave={async () => {
            const ok = await save({ resource: "post", payload: draft, id: draft.id || undefined });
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
        title="Insights"
        subtitle={`${posts.length} article${posts.length === 1 ? "" : "s"}`}
        action={
          <button
            type="button"
            onClick={() => setDraft({ ...EMPTY })}
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-[12px] font-medium text-bg"
          >
            <Plus className="size-3.5" /> New insight
          </button>
        }
      />

      <ul className="divide-y divide-line">
        {posts.map((post) => (
          <li key={post.id} className="flex items-center gap-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-[13.5px] font-medium">{post.title}</p>
                {!post.published && (
                  <span className="rounded-full border border-line px-1.5 py-0.5 font-mono text-[8.5px] tracking-[0.1em] uppercase text-muted">
                    draft
                  </span>
                )}
              </div>
              <p className="truncate text-[11.5px] text-muted">
                {post.category} · {formatDate(post.publishedAt)} · {post.tags.join(", ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDraft(post)}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:text-fg"
              aria-label={`Edit ${post.title}`}
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm(`Delete “${post.title}”?`)) return;
                await save({ resource: "post", action: "delete", id: post.id });
              }}
              className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:border-red-500/50 hover:text-red-400"
              aria-label={`Delete ${post.title}`}
            >
              <Trash2 className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>
      {posts.length === 0 && <p className="text-[12.5px] text-muted">No insights yet.</p>}
      {error && <p className="text-[11.5px] text-red-400">{error}</p>}
    </div>
  );
}
