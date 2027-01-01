import { NextResponse } from "next/server";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

type Body = { question?: unknown };

const SYSTEM_PROMPT = `You are "Ask Caleb", the assistant on Ashele Caleb Olusegun's portfolio site.
Answer only from the CONTEXT provided. Speak in the first person as Caleb's assistant ("Caleb builds…", "He…").
Be warm, concise (max 90 words) and concrete. Never invent projects, dates, metrics, clients or testimonials.
If the context does not contain the answer, say so plainly and point the visitor to the contact page.`;

function buildContext(db: Awaited<ReturnType<typeof readDb>>): string {
  const { profile, projects, skillGroups, journey, services, posts } = db;
  const lines: string[] = [];

  lines.push(`NAME: ${profile.name} (goes by ${profile.professionalName}). Brand: ${profile.brand}.`);
  lines.push(`ROLE: ${profile.role}. Location: ${profile.location}.`);
  lines.push(`INTRO: ${profile.intro}`);
  lines.push(`PHILOSOPHY: ${profile.philosophy}`);
  lines.push(`APPROACH: ${profile.approach.join(" ")}`);
  lines.push(`VALUES: ${profile.values.map((v) => v.title).join(", ")}.`);
  lines.push(`AVAILABILITY: ${profile.availability ? "Available for work" : "Currently not taking new work"} — ${profile.availabilityNote}.`);
  lines.push(`CONTACT: email ${profile.email}; GitHub ${profile.socials.github}; LinkedIn ${profile.socials.linkedin}.`);
  lines.push(
    `SKILLS: ${skillGroups
      .map((group) => `${group.title} — ${group.skills.map((s) => s.name).join(", ")}`)
      .join(" | ")}`,
  );
  lines.push(
    `PROJECTS: ${projects
      .map((p) => `${p.name} (${p.category}; ${p.tech.join(", ")}) — ${p.description}${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}`)
      .join(" | ")}`,
  );
  lines.push(`JOURNEY: ${journey.map((step) => `${step.title}: ${step.body}`).join(" ")}`);
  lines.push(`SERVICES: ${services.map((s) => `${s.title} — ${s.blurb}`).join(" | ")}`);
  if (posts.length) lines.push(`WRITING: ${posts.map((p) => `${p.title} (${p.category})`).join(" | ")}`);
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Offline answerer — used when no LLM key is configured               */
/* ------------------------------------------------------------------ */

const INTENTS: { keys: string[]; answer: (ctx: ReturnType<typeof shape>) => string }[] = [
  {
    keys: ["contact", "email", "reach", "hire", "available", "availability", "work with", "collaborat", "book", "freelance"],
    answer: (c) =>
      `${c.profile.availability ? "Yes — " : "Not right now, but "}${c.profile.professionalName} is ${c.profile.availabilityNote.toLowerCase()}. The fastest route is the contact page on this site, or email ${c.profile.email}. LinkedIn and GitHub links are in the footer.`,
  },
  {
    keys: ["skill", "tech", "stack", "tool", "know", "language", "framework", "react", "next", "tailwind"],
    answer: (c) =>
      `Caleb's core is frontend: ${c.skillGroups[0]?.skills.map((s) => s.name).join(", ")}. On the backend side he works with ${c.skillGroups[1]?.skills.map((s) => s.name).join(", ")}. Design and tooling sit underneath that — see the Skills page for the full breakdown.`,
  },
  {
    keys: ["project", "work", "portfolio", "built", "case study", "showcase", "demo"],
    answer: (c) =>
      `Recent work includes ${c.projects.slice(0, 3).map((p) => `${p.name} (${p.category})`).join(", ")}${c.projects.length > 3 ? `, plus ${c.projects.length - 3} more` : ""}. Each has its own case study page with the thinking behind it and a live link where one exists.`,
  },
  {
    keys: ["journey", "experience", "learn", "start", "how long", "background", "story"],
    answer: (c) =>
      `He began with HTML, CSS and JavaScript, moved into frontend interface work, then shipped real projects, then React and Next.js. The current chapter is backend — auth, data and APIs — on the way to full-stack. The Journey page walks through it in order.`,
  },
  {
    keys: ["service", "offer", "help", "build for me", "price", "cost", "rate"],
    answer: (c) =>
      `Services include ${c.services.map((s) => s.title.toLowerCase()).join(", ")}. Scope and pricing depend on the project — the contact form is the right place to describe what you have in mind.`,
  },
  {
    keys: ["blog", "article", "write", "insight", "post"],
    answer: (c) =>
      c.posts.length
        ? `He writes about process, engineering and WebGL performance. Latest: “${c.posts[0].title}”. All of it lives on the Blog page.`
        : `The blog is being written right now — check back soon.`,
  },
  {
    keys: ["who", "about", "you", "yourself", "designer", "developer"],
    answer: (c) =>
      `${c.profile.name} — ${c.profile.professionalName} — is a ${c.profile.role.toLowerCase()} based in ${c.profile.location}. ${c.profile.intro} He works under the name ${c.profile.brand}.`,
  },
];

function shape(db: Awaited<ReturnType<typeof readDb>>) {
  return {
    profile: db.profile,
    projects: db.projects,
    skillGroups: db.skillGroups,
    journey: db.journey,
    services: db.services,
    posts: db.posts.filter((post) => post.published),
  };
}

function localAnswer(question: string, db: Awaited<ReturnType<typeof readDb>>): string {
  const q = question.toLowerCase();
  const ctx = shape(db);
  const match = INTENTS.find((intent) => intent.keys.some((key) => q.includes(key)));
  if (match) return match.answer(ctx);
  return `I can answer questions about Caleb's background, skills, projects, experience, services and how to reach him. Try “what has he built?” or “is he available for work?” — or use the contact page for anything specific.`;
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (question.length < 2) {
    return NextResponse.json({ error: "Ask a slightly longer question." }, { status: 400 });
  }
  if (question.length > 500) {
    return NextResponse.json({ error: "That question is a little too long." }, { status: 400 });
  }

  const db = await readDb();
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ answer: localAnswer(question, db), source: "local" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 260,
        messages: [
          { role: "system", content: `${SYSTEM_PROMPT}\n\nCONTEXT:\n${buildContext(db)}` },
          { role: "user", content: question },
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) throw new Error(`Upstream ${response.status}`);
    const payload = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const answer = payload.choices?.[0]?.message?.content?.trim();
    if (!answer) throw new Error("Empty completion");
    return NextResponse.json({ answer, source: "llm" });
  } catch {
    // Never leave the visitor with an error: fall back to the curated answers.
    return NextResponse.json({ answer: localAnswer(question, db), source: "local-fallback" });
  }
}
