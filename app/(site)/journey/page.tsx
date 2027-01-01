import type { Metadata } from "next";
import Image from "next/image";
import { Award } from "lucide-react";
import { readDb } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Caleb's development journey in order — from the first HTML file to React, Next.js and backend engineering.",
};

const CERTIFICATES = [
  {
    year: "2024",
    title: "Youth Development Programme",
    detail: "1st Place — 1st Semester, 100 Level",
    image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=600&q=80",
  },
  {
    year: "2023",
    title: "React Development Certificate",
    detail: "Frontend Web Development",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
  },
  {
    year: "2022",
    title: "UI/UX Design Fundamentals",
    detail: "Design & Prototyping",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",
  },
];

export default async function JourneyPage() {
  const { journey } = await readDb();

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Timeline                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative px-5 pt-28 pb-20 sm:px-8 md:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(700px at 20% 0%, rgba(124, 58, 237, 0.10), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-4xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
            My Story
          </span>
          <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-6xl">
            The <span className="text-[#a855f7]">Journey</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50">
            From writing my first line of HTML to shipping real products — here&apos;s the story of
            how I became the developer I am today.
          </p>

          <ol className="relative mt-14 space-y-8 border-l border-white/10 pl-8">
            {journey.map((step) => (
              <li key={step.id} className="relative">
                <span className="absolute top-1.5 -left-[41px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#7c3aed] bg-[#0d0d0d]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
                </span>
                <Reveal y={16}>
                  <span className="inline-flex rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#c084fc] uppercase">
                    {step.phase}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
                    {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <p className="mt-10 pl-8 text-sm text-white/30 italic">More chapters to come...</p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Achievement                                                         */}
      {/* ------------------------------------------------------------------ */}
      <Reveal className="px-5 pb-20 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02]">
          <div className="grid gap-0 lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#c084fc] uppercase">
                <Award className="size-3.5" /> Achievement
              </span>
              <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">
                Youth Development Programme
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                I am proud to have won 1st place in the Youth Development Programme during my first
                semester as a 100 level student. This achievement reflects my dedication, hard work
                and commitment to excellence from the very beginning of my university journey. It
                pushed me to set higher standards for myself both academically and personally.
              </p>
            </div>
            <div className="relative min-h-[240px]">
              <Image
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=80"
                alt="Youth Development Programme — award ceremony"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </div>
      </Reveal>

      {/* ------------------------------------------------------------------ */}
      {/* Certificates                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-5 pb-28 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
            Credentials
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
            Certificates &amp; <span className="text-[#a855f7]">Awards</span>
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-all duration-300 hover:border-[#7c3aed]/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#0d0d0d]/80 px-2.5 py-1 text-[10px] font-semibold text-white/70 backdrop-blur">
                    {item.year}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/40">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
