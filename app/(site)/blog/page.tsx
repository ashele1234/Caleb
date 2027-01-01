import type { Metadata } from "next";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { BlogExplorer } from "@/components/sections/BlogExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Notes on process, frontend engineering and WebGL performance — written while building, not after.",
};

export default async function BlogPage() {
  const db = await readDb();
  const posts = db.posts
    .filter((post) => post.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <>
      <PageHeader
        label="Insights"
        title={
          <>
            Notes from
            <br />
            <span className="text-muted">the workbench.</span>
          </>
        }
        intro="Tutorials, discoveries, breakdowns and the occasional lesson learned the slow way. Written to be useful, not to fill a feed."
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8">
        <BlogExplorer posts={posts} />
      </section>
    </>
  );
}
