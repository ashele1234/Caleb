import { promises as fs } from "node:fs";
import path from "node:path";
import { seed, type Database } from "./content";

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "db.json");

let cache: Database | null = null;

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** Read the whole database, seeding it from `lib/content.ts` on first run. */
export async function readDb(): Promise<Database> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Database;
    cache = { ...clone(seed), ...parsed };
    return cache;
  } catch {
    await ensureDir();
    const initial = clone(seed);
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    cache = initial;
    return cache;
  }
}

/** Mutate the database through a callback and persist the result atomically. */
export async function writeDb(mutator: (db: Database) => void): Promise<Database> {
  const db = clone(await readDb());
  mutator(db);
  await ensureDir();
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_FILE);
  cache = db;
  return db;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 64);
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
