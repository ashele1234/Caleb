import { promises as fs } from "node:fs";
import path from "node:path";
import { seed, type Database } from "./content";

/**
 * Where the JSON store lives.
 *
 * Locally and in the sandbox this is `./.data`. On Vercel the deployment bundle
 * is read-only and only `/tmp` is writable, so the store moves there. `/tmp` is
 * per-instance and does not survive a cold start, which is why `writeDb` degrades
 * to an in-memory write instead of failing the request — see the note in README.
 */
export function dataDir(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  if (process.env.VERCEL) return path.join("/tmp", "jack3d-data");
  return path.join(process.cwd(), ".data");
}

let cache: Database | null = null;

function dbFile(): string {
  return path.join(dataDir(), "db.json");
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** Persist without ever throwing: a read-only filesystem must not 500 a page. */
async function persist(db: Database): Promise<void> {
  const file = dbFile();
  try {
    await fs.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, file);
  } catch (error) {
    console.warn(
      `[store] could not persist to ${file}; serving from memory for this instance.`,
      error instanceof Error ? error.message : error,
    );
  }
}

/** Read the whole database, seeding it from `lib/content.ts` on first run. */
export async function readDb(): Promise<Database> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(dbFile(), "utf8");
    const parsed = JSON.parse(raw) as Database;
    cache = { ...clone(seed), ...parsed };
    return cache;
  } catch {
    const initial = clone(seed);
    cache = initial;
    await persist(initial);
    return initial;
  }
}

/** Mutate the database through a callback and persist the result. */
export async function writeDb(mutator: (db: Database) => void): Promise<Database> {
  const db = clone(await readDb());
  mutator(db);
  cache = db;
  await persist(db);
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
