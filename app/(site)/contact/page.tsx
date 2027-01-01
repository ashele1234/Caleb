import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { readDb } from "@/lib/store";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or ask a question — reach Caleb by email, LinkedIn or GitHub, or use the contact form.",
};

export default async function ContactPage() {
  const { profile } = await readDb();

  const details = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    { icon: MapPin, label: "Location", value: profile.location, href: null },
    {
      icon: Github,
      label: "GitHub",
      value: "ashele1234",
      href: profile.socials.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Ashele Caleb",
      href: profile.socials.linkedin,
    },
  ];

  return (
    <section className="relative px-5 pt-28 pb-24 sm:px-8 md:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(700px at 30% 0%, rgba(124, 58, 237, 0.12), transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <span className="text-xs font-semibold tracking-[0.2em] text-[#a855f7] uppercase">
          Get In Touch
        </span>
        <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl">
          Let&apos;s build something <span className="text-[#a855f7]">amazing together.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50">
          Have a project in mind or want to collaborate? Feel free to reach me. I&apos;m always open
          to discussing new opportunities.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-3">
            {details.map((item) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7]">
                    <item.icon className="size-4 text-white" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] tracking-[0.2em] text-white/30 uppercase">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium text-white/80">
                      {item.value}
                    </span>
                  </span>
                </>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-all duration-300 hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5"
                >
                  {content}
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-white/20 transition-colors group-hover:text-white/60" />
                </a>
              ) : (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4"
                >
                  {content}
                </div>
              );
            })}

            <div className="rounded-2xl border border-[#7c3aed]/30 bg-[#7c3aed]/10 p-4">
              <p className="flex items-center gap-2 text-xs font-medium text-[#c084fc]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                {profile.availability ? "Available for work" : "Currently engaged"}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/50">{profile.availabilityNote}</p>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-8"
          >
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
