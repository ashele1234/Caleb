import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { readDb } from "@/lib/store";
import { PageHeader } from "@/components/layout/PageHeader";
import { Timeline } from "@/components/sections/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Caleb's development journey in order — from the first HTML file to React, Next.js and backend engineering.",
};

export default async function JourneyPage() {
  const db = await readDb();

  return (
    <>
      <PageHeader
        label="Journey"
        title={
          <>
            The path
            <br />
            <span className="text-muted">so far.</span>
          </>
        }
        intro="No invented milestones, no fabricated awards — just the honest sequence of how this craft was learned."
        meta={[
          { label: "Chapters", value: String(db.journey.length).padStart(2, "0") },
          { label: "Starting point", value: "HTML & CSS" },
          { label: "Current focus", value: "Full-stack" },
          { label: "Direction", value: "Forward" },
        ]}
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8">
        <Timeline steps={db.journey} />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-8">
          <div>
            <p className="mono-label">Next chapter</p>
            <p className="headline mt-3 max-w-lg text-[clamp(1.4rem,3vw,2.2rem)]">
              Want to be part of it?
            </p>
          </div>
          <Reveal>
            <MagneticButton href="/contact">
              Start a conversation <ArrowUpRight className="size-4" />
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
