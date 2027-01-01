import { readDb } from "@/lib/store";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const db = await readDb();
  return (
    <SiteChrome projects={db.projects} posts={db.posts}>
      {children}
    </SiteChrome>
  );
}
