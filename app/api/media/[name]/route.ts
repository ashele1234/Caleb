import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const safe = path.basename(name);
  const ext = safe.split(".").pop()?.toLowerCase() || "";
  if (!TYPES[ext]) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const dir = path.join(process.env.DATA_DIR || path.join(process.cwd(), ".data"), "uploads");
  try {
    const file = await fs.readFile(path.join(dir, safe));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": TYPES[ext],
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
