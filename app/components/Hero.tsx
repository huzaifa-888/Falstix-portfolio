"use client";

import { Inter, Playfair_Display } from "next/font/google";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const serif = Playfair_Display({ subsets: ["latin"], style: ["italic"], display: "swap" });

interface HeroProps {
  onNavigate: (page: string) => void;
}

const ROLES = [
  "Custom Website Development",
  "iOS & Android App Development",
  "AI Chatbots & Business Automation",
  "SEO & Google Ads Marketing",
  "UI/UX & Brand Design",
  "E-Commerce & WordPress Stores",
  "LMS & CRM Software",
  "YouTube & Reels Video Editing",
];

const TECH = [
  "Next.js", "React", "TypeScript", "Node.js", "Flutter", "WordPress",
  "Shopify", "Python", "OpenAI", "Google Ads", "Meta Ads", "Figma",
];

/* Gradient bars background (original) */
const BAR_COUNT = 15;
const BAR_DURATION = 2.5;

const CYAN = "#f72585"; // accent (pehle wali magenta theme)

/* =====================================================================
   Variable-Proximity heading (letters get bolder + glow near the cursor)
   ===================================================================== */
type Seg = { text: string; cls?: string; serif?: boolean };
const HEADING_LINES: Seg[][] = [
  [{ text: "Websites, Apps & " }, { text: "AI", cls: "pt-accent" }],
  [{ text: "That Grow Your ", cls: "pt-dim" }, { text: "Business", cls: "pt-accent", serif: true }],
];
const BASE_W = 500;
const MAX_W = 900;
const RADIUS = 190;

function ProximityHeading() {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const els = useRef<HTMLSpanElement[]>([]);
  const state = useRef<{ w: number; g: number }[]>([]);
  const mouse = useRef({ x: 0, y: 0, active: false, real: false });
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const tick = () => {
      const narrow = window.innerWidth < 600;
      const base = narrow ? 700 : BASE_W;
      const radius = narrow ? 100 : RADIUS;
      const m = mouse.current;
      let busy = false;

      const cx: number[] = [];
      const cy: number[] = [];
      if (m.active) {
        els.current.forEach((el, i) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          cx[i] = r.left + r.width / 2;
          cy[i] = r.top + r.height / 2;
        });
      }

      els.current.forEach((el, i) => {
        if (!el) return;
        let tw = base;
        let tg = 0;
        if (m.active) {
          const d = Math.hypot(m.x - cx[i], m.y - cy[i]);
          let t = Math.max(0, 1 - d / radius);
          t = t * t * (3 - 2 * t);
          tw = base + (MAX_W - base) * t;
          tg = t;
        }
        if (!state.current[i]) state.current[i] = { w: base, g: 0 };
        const st = state.current[i];
        const pw = Math.round(st.w);
        st.w += (tw - st.w) * 0.38;
        st.g += (tg - st.g) * 0.38;
        if (Math.abs(tw - st.w) < 0.8 && Math.abs(tg - st.g) < 0.02) {
          st.w = tw;
          st.g = tg;
        } else {
          busy = true;
        }
        const nw = Math.round(st.w);
        if (nw !== pw || st.g > 0.02 || el.style.textShadow !== "none") {
          el.style.fontWeight = String(nw);
          el.style.transform = st.g > 0.01 ? `scale(${1 + 0.12 * st.g})` : "none";
          el.style.textShadow =
            st.g > 0.04
              ? `0 0 ${6 + 14 * st.g}px rgba(247,37,133,${0.9 * st.g}), 0 0 ${2 + 5 * st.g}px rgba(255,255,255,${0.5 * st.g})`
              : "none";
        }
      });

      raf.current = m.active || busy ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf.current) raf.current = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.active = true;
      mouse.current.real = true;
      kick();
    };
    const onLeave = () => {
      mouse.current.active = false;
      kick();
    };
    if (canHover) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    // intro sweep
    let introRaf = 0;
    const t0 = performance.now() + 350;
    const dur = 1000;
    const intro = (now: number) => {
      const root = rootRef.current;
      if (!root || mouse.current.real) return;
      const p = (now - t0) / dur;
      if (p < 0) { introRaf = requestAnimationFrame(intro); return; }
      if (p >= 1) { mouse.current.active = false; kick(); return; }
      const rect = root.getBoundingClientRect();
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      mouse.current.x = rect.left - 60 + (rect.width + 120) * e;
      mouse.current.y = rect.top + rect.height * 0.5;
      mouse.current.active = true;
      kick();
      introRaf = requestAnimationFrame(intro);
    };
    introRaf = requestAnimationFrame(intro);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(introRaf);
      raf.current = 0;
    };
  }, []);

  let k = 0;

  return (
    <>
      <style>{`
        .pt-h1 {
          font-size: clamp(2.3rem, 5vw, 4.4rem);
          line-height: 1.06;
          letter-spacing: -2px;
          margin: 0 0 20px;
          color: #fff;
        }
        .pt-line { display: block; }
        .pt-word { display: inline-block; white-space: nowrap; }
        .pt-c {
          display: inline-block;
          animation: ptIn 0.34s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(var(--i) * 9ms + 20ms);
        }
        .pt-i { display: inline-block; font-weight: 750; transform-origin: 50% 70%; color: #fff; }
        .pt-dim .pt-i { color: #a79bb5; }
        .pt-accent .pt-i { color: ${CYAN}; }
        @keyframes ptIn {
          from { opacity: 0; transform: translateY(0.45em) scale(0.92); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) { .pt-c { animation: none; } }
      `}</style>
      <h1
        ref={rootRef}
        className="pt-h1"
        aria-label="Websites, Apps & AI That Grow Your Business"
        style={{ fontFamily: `${inter.style.fontFamily}, system-ui, sans-serif` }}
      >
        {HEADING_LINES.map((line, li) => (
          <span className="pt-line" key={li} aria-hidden>
            {line.map((seg, si) =>
              seg.text.split(/( )/).map((part, pi) => {
                if (part === " ") return " ";
                if (!part) return null;
                return (
                  <span
                    className={`pt-word ${seg.cls ?? ""}`}
                    key={`${li}-${si}-${pi}`}
                    style={
                      seg.serif
                        ? {
                            fontFamily: `${serif.style.fontFamily}, Georgia, serif`,
                            fontStyle: "italic",
                            letterSpacing: "-0.5px",
                          }
                        : undefined
                    }
                  >
                    {part.split("").map((ch, ci) => {
                      const idx = k++;
                      return (
                        <span className="pt-c" key={ci} style={{ "--i": idx } as CSSProperties}>
                          <span
                            className="pt-i"
                            ref={(el) => {
                              if (el) els.current[idx] = el;
                            }}
                          >
                            {ch}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                );
              })
            )}
          </span>
        ))}
      </h1>
    </>
  );
}

/* count-up for the stats */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now() + 300;
    const dur = 900;
    const f = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{v}{suffix}</>;
}

export default function Hero({ onNavigate }: HeroProps) {
  const typed = useTyping(ROLES);

  return (
    <div className="hero-wrap">
      {/* ---------- Background: original gradient bars ---------- */}
      <div className="gb-wrap" aria-hidden>
        {Array.from({ length: BAR_COUNT }).map((_, i) => (
          <div
            key={i}
            className="gb-bar"
            style={{
              animationDelay: `${-(i * (BAR_DURATION / BAR_COUNT) * 1.6).toFixed(2)}s`,
            }}
          />
        ))}
        <div className="gb-fade" />
      </div>

      {/* ---------- Content ---------- */}
      <main className="hero-inner">
        <div className="hero-text">
          <div className="rise pill" style={{ "--d": "0s" } as CSSProperties}>
            <i /> Available for new projects
          </div>

          <ProximityHeading />

          <div className="rise typed-wrap" style={{ "--d": "0.12s" } as CSSProperties}>
            <span className="typed-text">{typed}</span>
            <span className="typing-caret" aria-hidden />
          </div>

          <p className="rise lead" style={{ "--d": "0.2s" } as CSSProperties}>
            From idea to launch, we design, build and grow digital products
            that bring you customers and real results.
          </p>

          <div className="hero-btns rise" style={{ "--d": "0.28s" } as CSSProperties}>
            <button className="btn btn-ghost" onClick={() => onNavigate("services")}>
              All Services
            </button>
            <button className="btn btn-solid" onClick={() => onNavigate("projects")}>
              Explore Our Work
            </button>
          </div>

          <div className="hero-stats rise" style={{ "--d": "0.4s" } as CSSProperties}>
            {[
              { n: 30, suf: "+", l: "Projects Delivered" },
              { n: 10, suf: "", l: "Skilled Experts" },
              { n: 100, suf: "%", l: "Client Satisfaction" },
            ].map((st) => (
              <div key={st.l} className="stat">
                <div className="stat-n">
                  <CountUp to={st.n} suffix={st.suf} />
                </div>
                <div className="stat-l">{st.l}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ---------- Tech marquee (neeche, "Trusted by" ki jagah) ---------- */}
      <div className="trust rise" style={{ "--d": "0.5s" } as CSSProperties}>
        <p>Tools &amp; technologies we work with</p>
        <div className="marquee">
          <div className="track">
            {[...TECH, ...TECH].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100vh;
          height: 100svh;
          max-height: 100svh;
          min-height: 560px;
          overflow: hidden;
          padding-top: 68px;
          color: #fff;
          background: var(--bg, #05020a);
        }

        /* ============ Gradient Bars (original) ============ */
        .gb-wrap {
          position: absolute; inset: 0; z-index: 0; display: flex;
          pointer-events: none; overflow: hidden; background: #05020a;
        }
        .gb-bar {
          flex: 1 1 0; height: 100%; margin: 0 -0.5px; transform-origin: bottom; backface-visibility: hidden; will-change: transform, opacity;
          background: linear-gradient(
            to top,
            rgba(255, 140, 200, 0.95) 0%,
            rgba(247, 37, 133, 0.85) 18%,
            rgba(247, 37, 133, 0.4) 55%,
            rgba(247, 37, 133, 0) 100%
          );
          animation: gbPulse 2.5s ease-in-out infinite alternate;
        }
        .gb-fade {
          position: absolute; inset: 0;
          background:
            linear-gradient(to bottom, var(--bg, #05020a) 0%, rgba(0, 0, 0, 0) 35%),
            linear-gradient(to top, var(--bg, #05020a) 0%, rgba(0, 0, 0, 0) 18%),
            radial-gradient(ellipse at center, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 70%);
        }
        @keyframes gbPulse {
          0% { opacity: 0.12; transform: scaleY(0.55); }
          100% { opacity: 1; transform: scaleY(1); }
        }

        /* ============ Content ============ */
        .hero-inner {
          position: relative; z-index: 10; width: 100%; max-width: 900px; margin: 0 auto;
          display: flex; align-items: center; justify-content: center;
          padding: 0 24px 90px; flex: 1; min-height: 0;
        }
        .hero-text { width: 100%; text-align: center; display: flex; flex-direction: column; align-items: center; }

        .pill {
          display: inline-flex; align-items: center; gap: 9px; padding: 7px 15px; margin-bottom: 22px;
          border-radius: 999px; font-size: 12px; font-weight: 500; letter-spacing: 0.4px; color: #ffd6ea;
          background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(10px);
        }
        .pill i { width: 7px; height: 7px; border-radius: 50%; background: ${CYAN}; animation: pulseDot 2s infinite; }

        .rise { opacity: 0; animation: riseIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: var(--d, 0s); }
        @keyframes riseIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

        .typed-wrap {
          display: flex; align-items: center; justify-content: center; min-height: 40px; margin: 0 auto 10px;
          font-size: clamp(1.05rem, 1.9vw, 1.4rem); line-height: 1.35; font-weight: 700; letter-spacing: -0.02em;
        }
        .typed-text {
          background: linear-gradient(90deg, #fff 0%, #ffb3d9 55%, ${CYAN} 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .typing-caret { display: inline-block; width: 2px; height: 1.1em; margin-left: 5px; background: ${CYAN}; animation: blink 0.65s step-start infinite; }
        .lead { max-width: 520px; margin: 0 auto 28px; font-size: 15px; line-height: 1.7; color: #a39aae; font-weight: 300; }

        .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-bottom: 32px; }
        .btn {
          position: relative; overflow: hidden; padding: 13px 28px; font-size: 0.92rem; font-weight: 600;
          border-radius: 999px; cursor: pointer; transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .btn:hover { transform: translateY(-3px); }
        .btn:active { transform: translateY(-1px); }
        .btn-ghost { background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.22); color: #fff; backdrop-filter: blur(8px); }
        .btn-ghost:hover { border-color: ${CYAN}; box-shadow: 0 0 24px rgba(247, 37, 133, 0.25); }
        .btn-solid { background: #fff; border: 1px solid #fff; color: #031016; box-shadow: 0 14px 40px rgba(247, 37, 133, 0.25); }
        .btn-solid:hover { box-shadow: 0 16px 50px rgba(247, 37, 133, 0.5); }
        .btn-solid::after {
          content: ''; position: absolute; top: 0; left: -80%; width: 50%; height: 100%;
          background: linear-gradient(100deg, transparent, rgba(247, 37, 133, 0.45), transparent);
          transform: skewX(-20deg); animation: sheen 3.6s ease-in-out infinite;
        }
        @keyframes sheen { 0%, 60% { left: -80%; } 100% { left: 140%; } }

        .hero-stats { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
        .stat {
          min-width: 130px; padding: 14px 22px; border-radius: 16px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02));
          border: 1px solid rgba(255, 255, 255, 0.09); backdrop-filter: blur(8px);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .stat:hover { transform: translateY(-3px); border-color: rgba(247, 37, 133, 0.45); }
        .stat-n {
          font-size: 1.8rem; font-weight: 800; font-variant-numeric: tabular-nums;
          background: linear-gradient(180deg, #fff 30%, #ff8cc8 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .stat-l { margin-top: 4px; font-size: 0.78rem; color: #a39aae; }

        /* ============ Tech marquee ============ */
        .trust { position: absolute; left: 0; right: 0; bottom: 22px; z-index: 10; text-align: center; }
        .trust p { margin: 0 0 12px; font-size: 12px; letter-spacing: 1.2px; color: #85798f; text-transform: uppercase; }
        .marquee {
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
        }
        .track { display: flex; gap: 48px; width: max-content; animation: scrollX 28s linear infinite; will-change: transform; }
        .track span { font-size: 17px; font-weight: 700; letter-spacing: -0.2px; color: rgba(255, 255, 255, 0.42); white-space: nowrap; transition: color 0.2s ease; }
        .track span:hover { color: ${CYAN}; }
        @keyframes scrollX { to { transform: translateX(-50%); } }

        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        @keyframes pulseDot { 0%, 100% { box-shadow: 0 0 0 0 rgba(247, 37, 133, 0.55); } 50% { box-shadow: 0 0 0 6px rgba(247, 37, 133, 0); } }

        /* ============ Mobile ============ */
        @media (max-width: 900px) {
          .hero-wrap { height: auto; max-height: none; min-height: 100svh; overflow: hidden; }
          .hero-inner { padding: 10px 20px 130px; }
        }
        @media (max-width: 768px) {
          .gb-bar:nth-child(even) { display: none; }
        }
        @media (max-width: 480px) {
          .hero-inner { padding-left: 16px; padding-right: 16px; }
          .stat { min-width: 100px; padding: 12px 14px; }
          .stat-n { font-size: 1.4rem; }
          .track { gap: 32px; }
          .track span { font-size: 15px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .rise { opacity: 1; animation: none; }
          .gb-bar { animation: none; opacity: 0.6; }
          .track, .btn-solid::after { animation: none; }
        }
      `}</style>
    </div>
  );
}

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const idx = useRef(0);
  const dir = useRef<"type" | "pause" | "del">("type");
  const pos = useRef(0);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[idx.current];
      if (dir.current === "type") {
        pos.current += 1;
        setText(word.slice(0, pos.current));
        if (pos.current === word.length) {
          dir.current = "pause";
          t = setTimeout(tick, 950);
          return;
        }
        t = setTimeout(tick, 38);
      } else if (dir.current === "pause") {
        dir.current = "del";
        t = setTimeout(tick, 200);
      } else {
        pos.current -= 1;
        setText(word.slice(0, pos.current));
        if (pos.current === 0) {
          dir.current = "type";
          idx.current = (idx.current + 1) % words.length;
          t = setTimeout(tick, 300);
          return;
        }
        t = setTimeout(tick, 24);
      }
    };
    t = setTimeout(tick, 300);
    return () => clearTimeout(t);
  }, [words]);

  return text;
}