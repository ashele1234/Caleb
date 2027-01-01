"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, Loader2, Sparkles, X } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/Nav";
import type { Database } from "@/lib/content";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  label: string;
  hint: string;
  kind: "nav" | "project" | "post" | "ask";
  href?: string;
  question?: string;
};

export function CommandPalette({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: Pick<Database, "projects" | "posts">;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState("");
  const [asked, setAsked] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reset = useCallback(() => {
    setQuery("");
    setActive(0);
    setAnswer("");
    setAsked("");
    setError("");
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!open) {
      reset();
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = "hidden";

    // Escape must close the palette wherever focus currently sits.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, reset, onClose]);

  const items = useMemo<Item[]>(() => {
    const q = query.trim().toLowerCase();
    const nav: Item[] = NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      label: link.label,
      hint: "Navigate",
      kind: "nav",
      href: link.href,
    }));

    const projects: Item[] = data.projects
      .filter((project) => !q || project.name.toLowerCase().includes(q) || project.tech.join(" ").toLowerCase().includes(q))
      .map((project) => ({
        id: `project-${project.slug}`,
        label: project.name,
        hint: "Project",
        kind: "project",
        href: `/projects/${project.slug}`,
      }));

    const posts: Item[] = data.posts
      .filter((post) => post.published)
      .filter((post) => !q || post.title.toLowerCase().includes(q) || post.tags.join(" ").toLowerCase().includes(q))
      .map((post) => ({
        id: `post-${post.slug}`,
        label: post.title,
        hint: "Insight",
        kind: "post",
        href: `/blog/${post.slug}`,
      }));

    const filteredNav = q ? nav.filter((item) => item.label.toLowerCase().includes(q)) : nav;
    const base = [...filteredNav, ...projects, ...posts].slice(0, 8);

    if (q.length > 2) {
      base.unshift({
        id: "ask",
        label: query.trim(),
        hint: "Ask Caleb",
        kind: "ask",
        question: query.trim(),
      });
    }
    return base;
  }, [query, data.projects, data.posts]);

  useEffect(() => setActive(0), [query]);

  const ask = useCallback(
    async (question: string) => {
      setLoading(true);
      setAnswer("");
      setError("");
      setAsked(question);
      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question }),
        });
        const payload = (await response.json()) as { answer?: string; error?: string };
        if (!response.ok) throw new Error(payload.error || "Something went wrong.");
        setAnswer(payload.answer || "");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const select = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      if (item.kind === "ask") {
        void ask(item.question || query.trim());
        return;
      }
      if (item.href) {
        onClose();
        router.push(item.href);
      }
    },
    [ask, onClose, query, router],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % Math.max(items.length, 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index - 1 + items.length) % Math.max(items.length, 1));
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (asked && !loading) return;
      select(items[active]);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <button
        type="button"
        aria-label="Close command palette"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-bg/70 backdrop-blur-xl"
      />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Sparkles className="size-4 shrink-0 text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search the site, or ask Caleb anything…"
            className="w-full bg-transparent text-[14.5px] text-fg outline-none placeholder:text-muted"
            aria-label="Search or ask a question"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            className="grid size-7 shrink-0 place-items-center rounded-md border border-line text-muted hover:text-fg"
            aria-label="Close"
          >
            <X className="size-3.5" />
          </button>
        </div>

        {asked ? (
          <div className="max-h-[52vh] overflow-y-auto px-5 py-5">
            <p className="mono-label">Ask Caleb</p>
            <p className="mt-2 text-[14px] text-fg">{asked}</p>
            <div className="mt-4 border-l border-accent/50 pl-4">
              {loading && (
                <p className="flex items-center gap-2 font-mono text-[12px] text-muted">
                  <Loader2 className="size-3.5 animate-spin" /> thinking…
                </p>
              )}
              {error && <p className="font-mono text-[12px] text-red-400">{error}</p>}
              {!loading && !error && (
                <p className="font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap text-fg/90">
                  {answer}
                  <span className="caret ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-mint" />
                </p>
              )}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAsked("");
                  setAnswer("");
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-muted hover:text-fg"
              >
                Ask another
              </button>
              <a
                href="/contact"
                className="rounded-full bg-accent px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-white"
              >
                Get in touch
              </a>
            </div>
          </div>
        ) : (
          <ul className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
            {items.length === 0 && (
              <li className="px-3 py-6 text-center text-[13px] text-muted">
                Nothing matches “{query}”. Try asking Caleb instead.
              </li>
            )}
            {items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => select(item)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                    index === active ? "bg-surface-2 text-fg" : "text-muted",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[9px] tracking-[0.16em] uppercase",
                      item.kind === "ask" ? "text-mint" : "text-muted",
                    )}
                  >
                    {item.kind === "ask" ? "AI" : item.hint.slice(0, 4)}
                  </span>
                  <span className="flex-1 truncate text-[13.5px]">{item.label}</span>
                  {index === active && <CornerDownLeft className="size-3.5 shrink-0 opacity-60" />}
                  {item.kind !== "ask" && <ArrowRight className="size-3 shrink-0 opacity-30" />}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted">
          <span>↑↓ navigate · ⏎ select · esc close</span>
          <span>Ctrl / ⌘ K</span>
        </div>
      </div>
    </div>
  );
}
