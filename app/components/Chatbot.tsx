"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { WhatsAppIcon } from "./icons";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = { role: "assistant", content: "Hi! 👋 I'm the Falestix assistant. Ask me about our services, how to start a project, or how to contact us." };
const QUICK = ["Our services", "Pricing", "Start a project", "Contact"];

const WA_LINK = "https://wa.me/13155886160?text=Hello%20Falestix!%20I'd%20like%20to%20inquire%20about%20your%20services.";

// Floating buttons: one stacked group, hidden until the visitor scrolls past the hero.
const fabCss = `
  .fab-wrap { position: fixed; right: 20px; bottom: 20px; z-index: 95; display: flex; flex-direction: column; gap: 14px; transition: opacity .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1); }
  .fab-wrap.hide { opacity: 0; transform: translateY(18px); pointer-events: none; }
  .fab-wrap .cb-fab, .fab-wrap .wa { position: relative; inset: auto; right: auto; bottom: auto; animation: none; }
  .cb-panel { bottom: 90px; }
  @media (max-width: 480px) { .fab-wrap { right: 16px; bottom: 16px; } .cb-panel { bottom: 12px; } }
  @media (prefers-reduced-motion: reduce) { .fab-wrap { transition: none; } }
`;

// Turn plain URLs in a reply into clickable links.
function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\//, "")}</a> : part
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [past, setPast] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // The floating buttons stay hidden on the first screen and appear once the visitor scrolls past it.
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, open]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (raw: string) => {
    const content = raw.trim();
    if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const d = await r.json();
      setMsgs((m) => [...m, { role: "assistant", content: d.reply || "Sorry, something went wrong." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Connection problem. Please try again, or message us on WhatsApp." }]);
    }
    setBusy(false);
  };

  return (
    <>
      <style>{fabCss}</style>
      <div className={`fab-wrap${past || open ? "" : " hide"}`}>
        {!open && (
          <button className="cb-fab" onClick={() => setOpen(true)} aria-label="Open chat assistant" tabIndex={past ? 0 : -1}>
            <MessageCircle size={26} />
            <span className="cb-dot" />
          </button>
        )}
        <a className="wa" href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" tabIndex={past || open ? 0 : -1}>
          <WhatsAppIcon width={28} height={28} />
        </a>
      </div>
      {open && (
        <section className="cb-panel" role="dialog" aria-label="Chat assistant">
          <div className="cb-head">
            <div className="cb-av"><Bot size={22} /></div>
            <div><b>Falestix Assistant</b><small><i /> Online · replies instantly</small></div>
            <button className="cb-x" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div className="cb-msgs" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`cb-m ${m.role === "user" ? "user" : "bot"}`}>{m.role === "assistant" ? linkify(m.content) : m.content}</div>
            ))}
            {busy && <div className="cb-m bot cb-typing" aria-label="Typing"><i /><i /><i /></div>}
            <div ref={end} />
          </div>
          {msgs.length === 1 && (
            <div className="cb-quick">
              {QUICK.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
            </div>
          )}
          <form className="cb-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question…" maxLength={400} aria-label="Your message" />
            <button className="cb-send" type="submit" disabled={busy || !text.trim()} aria-label="Send"><Send size={18} /></button>
          </form>
        </section>
      )}
    </>
  );
}
