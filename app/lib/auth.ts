import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "fx_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

// Password: default 123456789, change it by setting ADMIN_PASSWORD in .env.local / hosting dashboard.
function password() {
  return process.env.ADMIN_PASSWORD || "123456789";
}
function secret() {
  return process.env.ADMIN_SECRET || `falestix::${password()}`;
}

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

export function checkPassword(input: string) {
  // hash both so lengths always match for timingSafeEqual
  const h = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
  return safeEqual(h(input), h(password()));
}

export function createToken() {
  const exp = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = String(exp);
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token: string | undefined) {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  if (!safeEqual(sig, sign(payload))) return false;
  return Number(payload) > Date.now();
}

export async function isAdmin() {
  const store = await cookies();
  return verifyToken(store.get(COOKIE_NAME)?.value);
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_SECONDS,
};

// very small in-memory brute-force guard (per server instance)
const attempts = new Map<string, { n: number; first: number }>();
export function tooManyAttempts(key: string) {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || now - rec.first > 10 * 60 * 1000) return false;
  return rec.n >= 6;
}
export function recordFailure(key: string) {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || now - rec.first > 10 * 60 * 1000) attempts.set(key, { n: 1, first: now });
  else rec.n += 1;
}
export function clearFailures(key: string) {
  attempts.delete(key);
}
