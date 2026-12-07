import { fallbackReply, SYSTEM_PROMPT } from "../../lib/knowledge";

export const dynamic = "force-dynamic";

type Msg = { role: "user" | "assistant"; content: string };

// tiny in-memory rate limit: 20 messages per minute per visitor
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > 20;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ reply: "You are sending messages very fast. Please wait a moment and try again." }, { status: 429 });

  let messages: Msg[] = [];
  try {
    const body = await request.json();
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m: Msg) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
      .slice(-12)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 600) }));
  } catch {}
  while (messages.length && messages[0].role !== "user") messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user" || !last.content.trim()) return Response.json({ reply: "Please type your question." }, { status: 400 });

  const key = process.env.ANTHROPIC_API_KEY;
  if (key) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
          max_tokens: 400,
          system: SYSTEM_PROMPT,
          messages,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (r.ok) {
        const data = await r.json();
        const text = (data.content ?? []).map((c: { type: string; text?: string }) => (c.type === "text" ? c.text : "")).join("").trim();
        if (text) return Response.json({ reply: text, mode: "ai" });
      }
    } catch {}
  }
  // No key (or the AI call failed): answer from the built-in knowledge base.
  return Response.json({ reply: fallbackReply(last.content), mode: "basic" });
}
