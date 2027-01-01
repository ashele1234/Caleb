import { SiteHeader } from "@/components/site/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <SiteHeader />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
    </div>
  );
}
