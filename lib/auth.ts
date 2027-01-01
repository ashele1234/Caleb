import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "jack3d_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

/**
 * The signing secret. There is deliberately no fallback value: a hardcoded
 * default would let anyone forge an admin cookie on a deployment that forgot
 * to configure it. Without a secret, admin access stays closed.
 */
function secret(): string | null {
  const value = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return value && value.length >= 8 ? value : null;
}

export function isAuthConfigured(): boolean {
  return secret() !== null && Boolean(process.env.ADMIN_PASSWORD);
}

function sign(payload: string): string {
  const key = secret();
  if (!key) return "";
  return createHmac("sha256", key).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

/** Verify the admin password. The password never leaves the server. */
export function checkPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  return safeEqual(candidate, expected);
}

export function createSessionToken(): string | null {
  const issued = Date.now().toString();
  const mac = sign(issued);
  return mac ? `${issued}.${mac}` : null;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const [issued, mac] = token.split(".");
  if (!issued || !mac) return false;
  const expected = sign(issued);
  if (!expected || !safeEqual(mac, expected)) return false;
  const age = Date.now() - Number(issued);
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE * 1000;
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE,
  secure: process.env.NODE_ENV === "production",
};
