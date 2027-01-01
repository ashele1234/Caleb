"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { BlogPost } from "@/lib/content";
import { cn, formatDate, readingTime } from "@/lib/utils";

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const tags = useMemo(
    () => ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags)))],
    [posts],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = tag === "All" || post.tags.includes(tag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [posts, query, tag]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex w-full items-center gap-2 rounded-full border border-line px-4 py-2.5 sm:max-w-xs">
          <Search className="size-3.5 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search insights…"
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted"
            aria-label="Search insights"
          />
        </label>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[9.5px] tracking-[0.12em] uppercase transition-colors",
                tag === item
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
        {visible.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group grid gap-3 bg-bg p-6 transition-colors hover:bg-surface sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted">
                <span className="text-accent">{post.category}</span>
                <span>{formatDate(post.publishedAt)}</span>
                <span>{readingTime(post.body)} min read</span>
              </div>
              <h2 className="mt-3 text-[clamp(1.1rem,2.2vw,1.5rem)] font-semibold tracking-tight transition-colors group-hover:text-accent">
                {post.title}
              </h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{post.excerpt}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-full border border-line transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-12 text-center text-[14px] text-muted">
          Nothing matches that yet — try a different tag.
        </p>
      )}
    </div>
  );
}
