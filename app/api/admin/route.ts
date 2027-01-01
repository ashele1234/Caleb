import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { isAdmin } from "@/lib/auth";
import { readDb, slugify, uid, writeDb } from "@/lib/store";
import type { BlogPost, Database, Project, Testimonial } from "@/lib/content";

export const dynamic = "force-dynamic";

type Payload = Record<string, unknown>;

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}
function bool(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}
function list(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await readDb());
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: { resource?: string; action?: string; payload?: Payload; id?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { resource, action, payload = {}, id } = body;
  const data = await readDb();

  try {
    await writeDb((db) => {
      switch (resource) {
        case "project": {
          if (action === "delete" && id) {
            db.projects = db.projects.filter((item) => item.id !== id);
            return;
          }
          const name = str(payload.name, "Untitled project");
          const record: Project = {
            id: id || uid("p"),
            slug: str(payload.slug) || slugify(name),
            name,
            tagline: str(payload.tagline),
            description: str(payload.description),
            story: str(payload.story),
            category: str(payload.category, "Web App"),
            tech: list(payload.tech),
            image: str(payload.image, "/images/project-placeholder.jpg"),
            liveUrl: str(payload.liveUrl) || null,
            repoUrl: str(payload.repoUrl) || null,
            featured: bool(payload.featured),
            order: Number(payload.order) || db.projects.length + 1,
            year: str(payload.year),
          };
          const index = db.projects.findIndex((item) => item.id === record.id);
          if (index >= 0) db.projects[index] = { ...db.projects[index], ...record };
          else db.projects.push(record);
          return;
        }
        case "post": {
          if (action === "delete" && id) {
            db.posts = db.posts.filter((item) => item.id !== id);
            return;
          }
          const title = str(payload.title, "Untitled insight");
          const record: BlogPost = {
            id: id || uid("b"),
            slug: str(payload.slug) || slugify(title),
            title,
            excerpt: str(payload.excerpt),
            body: str(payload.body),
            category: str(payload.category, "Engineering"),
            tags: list(payload.tags),
            publishedAt: str(payload.publishedAt, new Date().toISOString().slice(0, 10)),
            published: bool(payload.published, true),
          };
          const index = db.posts.findIndex((item) => item.id === record.id);
          if (index >= 0) db.posts[index] = { ...db.posts[index], ...record };
          else db.posts.unshift(record);
          return;
        }
        case "testimonial": {
          if (action === "delete" && id) {
            db.testimonials = db.testimonials.filter((item) => item.id !== id);
            return;
          }
          const record: Testimonial = {
            id: id || uid("t"),
            name: str(payload.name),
            role: str(payload.role),
            quote: str(payload.quote),
            published: bool(payload.published, true),
          };
          const index = db.testimonials.findIndex((item) => item.id === record.id);
          if (index >= 0) db.testimonials[index] = { ...db.testimonials[index], ...record };
          else db.testimonials.push(record);
          return;
        }
        case "message": {
          if (action === "delete" && id) {
            db.messages = db.messages.filter((item) => item.id !== id);
            return;
          }
          if (action === "read" && id) {
            db.messages = db.messages.map((item) =>
              item.id === id ? { ...item, read: true } : item,
            );
          }
          return;
        }
        case "profile": {
          db.profile = {
            ...db.profile,
            name: str(payload.name, db.profile.name),
            professionalName: str(payload.professionalName, db.profile.professionalName),
            brand: str(payload.brand, db.profile.brand),
            role: str(payload.role, db.profile.role),
            location: str(payload.location, db.profile.location),
            email: str(payload.email, db.profile.email),
            intro: str(payload.intro, db.profile.intro),
            philosophy: str(payload.philosophy, db.profile.philosophy),
            availability: bool(payload.availability, db.profile.availability),
            availabilityNote: str(payload.availabilityNote, db.profile.availabilityNote),
            photo: str(payload.photo, db.profile.photo),
            socials: {
              github: str((payload.socials as Payload)?.github, db.profile.socials.github),
              linkedin: str((payload.socials as Payload)?.linkedin, db.profile.socials.linkedin),
            },
          };
          return;
        }
        case "skills": {
          const groups = payload.skillGroups;
          if (Array.isArray(groups)) {
            db.skillGroups = groups as Database["skillGroups"];
          }
          return;
        }
        default:
          throw new Error("Unknown resource");
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true, data });
}

/** Image upload: files live in the data volume and are served by /api/media/[name]. */
export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  }
  if (file.size > 6 * 1024 * 1024) {
    return NextResponse.json({ error: "Images must be under 6 MB." }, { status: 413 });
  }
  const type = file.type || "image/jpeg";
  if (!type.startsWith("image/")) {
    return NextResponse.json({ error: "Only image files are accepted." }, { status: 415 });
  }

  const ext = type.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
  const name = `${uid("img")}.${ext}`;
  const dir = path.join(process.env.DATA_DIR || path.join(process.cwd(), ".data"), "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));

  return NextResponse.json({ ok: true, url: `/api/media/${name}` });
}
