import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Gauge, LayoutTemplate } from "lucide-react";
import { readDb } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ashele Caleb Olusegun — a frontend developer from Nigeria building responsive, user-friendly and performance-driven websites.",
};

const STATS = [
  { value: "02+", label: "Years Experience" },
  { value: "15+", label: "Projects Completed" },
  { value: "10+", label: "Happy Clients" },
  { value: "05+", label: "Technologies" },
];

const SERVICES = [
  {
    icon: Code2,
    title: "Frontend Development",
    body: "Building pixel-perfect, responsive and interactive interfaces.",
  },
  {
    icon: LayoutTemplate,
    title: "UI/UX Implementation",
    body: "Converting designs into beautiful and user-friendly websites.",
  },
  {
    icon: Gauge,
    title: "Performance Optimized",
    body: "Writing optimized code for fast loading and best performance.",
  },
];

export default async function AboutPage() {
  const { profile } = await readDb();

  const facts = [
    { label: "Name", value: profile.name },
    { label: "Location", value: profile.location },
    { label: "Experience", value: "2+ Years" },
    { label: "Email", value: profile.email },
  ];

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Intro                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative px-5 pt-28 pb-20 sm:px-8 md:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(700px at 15% 0%, rgba(124, 58, 237, 0.10), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
              About Me
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
              Get to <span className="text-[#a855f7]">know me</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/50">
              I&apos;m a passionate Frontend Developer with a strong focus on building responsive,
              user-friendly and performance-driven websites. I enjoy turning ideas into real products
              that people love.
            </p>

            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                >
                  <dt className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 truncate text-sm font-medium text-white/80">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#7c3aed]/30"
            >
              More About Me
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[360px]">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#7c3aed]/25 via-transparent to-[#a855f7]/20 blur-2xl" />
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#7c3aed]/50 to-[#a855f7]/30" />
            <Image
              src={profile.photo}
              alt={profile.name}
              width={720}
              height={900}
              sizes="(max-width: 1024px) 90vw, 360px"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Stats                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-5 sm:px-8 md:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-4 rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col justify-center">
            <p className="text-2xl font-black text-white">{profile.professionalName}</p>
            <p className="mt-1 text-xs text-white/40">Frontend Developer</p>
          </div>
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/5 bg-[#111] px-5 py-4">
              <p className="bg-gradient-to-r from-[#7c3aed] to-[#c084fc] bg-clip-text text-2xl font-black text-transparent">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] tracking-wide text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* What I do                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-5 py-24 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
            About Me
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl">
            Crafting clean code &amp; <span className="text-[#a855f7]">seamless experiences.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50">
            I specialise in building modern web applications using React, Tailwind CSS and
            JavaScript. I focus on writing clean, maintainable code and delivering exceptional user
            experiences.
          </p>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <Reveal className="space-y-4">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="group flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7]">
                    <service.icon className="size-5 text-white" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{service.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">{service.body}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            <div className="relative">
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#7c3aed]/40 to-[#a855f7]/20" />
              <Image
                src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=900&q=80"
                alt="Workspace setup"
                width={900}
                height={700}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="relative h-full w-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
