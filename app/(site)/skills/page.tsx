import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The technologies Caleb works with — HTML, CSS, JavaScript, TypeScript, React, Tailwind, Git, Figma and more.",
};

const TECHNOLOGIES = [
  { abbr: "H5", name: "HTML5" },
  { abbr: "CS", name: "CSS3" },
  { abbr: "JS", name: "JavaScript" },
  { abbr: "TS", name: "TypeScript" },
  { abbr: "Re", name: "React" },
  { abbr: "TW", name: "Tailwind" },
  { abbr: "Sa", name: "Sass" },
  { abbr: "Gi", name: "Git" },
  { abbr: "Fi", name: "Figma" },
  { abbr: "Vi", name: "Vite" },
];

const PROFICIENCY = [
  { name: "React", value: 90 },
  { name: "JavaScript", value: 85 },
  { name: "CSS / Tailwind", value: 92 },
  { name: "TypeScript", value: 78 },
  { name: "Figma", value: 75 },
  { name: "Git", value: 70 },
];

const TRAITS = ["Problem Solver", "Clean Code", "Fast Learner", "Team Player"];

const TOOLKIT = [
  { name: "React / Next.js", value: 90 },
  { name: "JavaScript / TypeScript", value: 85 },
  { name: "HTML / CSS", value: 95 },
  { name: "Tailwind CSS", value: 80 },
  { name: "UI/UX & Figma", value: 75 },
];

function Bar({ name, value }: { name: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-white/80">{name}</span>
        <span className="text-xs text-[#a855f7]">{value}%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsPage() {
  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Technologies                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative px-5 pt-28 pb-20 sm:px-8 md:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(700px at 80% 0%, rgba(124, 58, 237, 0.10), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
            My Skills
          </span>
          <h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl">
            Technologies I <span className="text-[#a855f7]">work with</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50">
            I use modern technologies to build fast, scalable and beautiful web applications.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-6 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-sm font-black text-white transition-transform duration-300 group-hover:scale-105">
                  {tech.abbr}
                </span>
                <span className="text-sm font-medium text-white/70">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Proficiency                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-5 pb-20 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-7xl rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
            Proficiency
          </span>
          <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">Skill overview</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {PROFICIENCY.map((item) => (
              <Bar key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Toolkit                                                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-5 pb-28 sm:px-8 md:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
              My Skills
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
              My technical <span className="text-[#a855f7]">toolkit</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/50">
              I love working with modern technologies to build efficient and scalable products.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-3 py-1.5 text-xs font-medium text-[#c084fc]"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-5 rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-8">
            {TOOLKIT.map((item) => (
              <Bar key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
