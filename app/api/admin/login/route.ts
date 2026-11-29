import { cookies } from "next/headers";
import { checkPassword, clearFailures, cookieOptions, COOKIE_NAME, createToken, recordFailure, tooManyAttempts } from "../../../lib/auth";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooManyAttempts(ip)) {
    return Response.json({ error: "Too many attempts. Please wait 10 minutes and try again." }, { status: 429 });
  }

  let password = "";
  try {
    password = String((await request.json()).password ?? "");
  } catch {}

  if (!checkPassword(password)) {
    recordFailure(ip);
    return Response.json({ error: "Wrong password." }, { status: 401 });
  }

  clearFailures(ip);
  (await cookies()).set(COOKIE_NAME, createToken(), cookieOptions);
  return Response.json({ ok: true });
}
