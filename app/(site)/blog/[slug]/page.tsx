import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { readDb } from "@/lib/store";
import { RichText } from "@/components/ui/RichText";
import { formatDate, readingTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const post = db.posts.find((item) => item.slug === slug && item.published);
  if (!post) return { title: "Insight not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const db = await readDb();
  const posts = db.posts
    .filter((post) => post.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <article>
      <header className="mx-auto w-full max-w-[820px] px-5 pt-32 pb-10 sm:px-8 sm:pt-40">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5" /> All insights
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[9.5px] tracking-[0.16em] uppercase text-muted">
          <span className="rounded-full border border-accent/40 px-2.5 py-1 text-accent">
            {post.category}
          </span>
          <span>{formatDate(post.publishedAt)}</span>
          <span>{readingTime(post.body)} min read</span>
        </div>

        <h1 className="display mt-6 text-[clamp(1.9rem,4.6vw,3.4rem)]">{post.title}</h1>
        <p className="mt-6 text-[16px] leading-relaxed text-muted balance">{post.excerpt}</p>
      </header>

      <div className="mx-auto w-full max-w-[820px] px-5 pb-16 sm:px-8">
        <div className="border-t border-line pt-10">
          <RichText body={post.body} />
        </div>

        <div className="mt-12 flex flex-wrap gap-1.5 border-t border-line pt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] tracking-[0.1em] uppercase text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <nav className="border-t border-line" aria-label="Next insight">
        <Link
          href={`/blog/${next.slug}`}
          className="group mx-auto flex w-full max-w-[820px] items-center justify-between gap-6 px-5 py-10 sm:px-8"
        >
          <div>
            <p className="mono-label">Next insight</p>
            <p className="mt-2 text-[clamp(1.1rem,2.4vw,1.5rem)] font-semibold tracking-tight transition-colors group-hover:text-accent">
              {next.title}
            </p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
            <ArrowUpRight className="size-4" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
