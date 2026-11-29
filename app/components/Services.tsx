"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";

type Service = {
  title: string;
  tag: string;
  features: string[];
  tech: string[];
  desc: string;
};

const services: Service[] = [
  { title: "Website Development", tag: "Web", features: ["React & Next.js Development", "Tailwind CSS Styling", "SEO Optimized Structure", "REST API Integration", "Responsive All Devices", "Page Speed Optimization"], tech: ["React", "Next.js", "Tailwind", "Node.js", "MongoDB"], desc: "We build fast, modern, and fully responsive websites using the latest technologies like React and Next.js. From landing pages to full-stack web applications, we deliver clean code and stunning design tailored to your business goals." },
  { title: "WordPress Websites", tag: "WordPress", features: ["Custom Theme Development", "WooCommerce E-Commerce", "Plugin Development", "Speed & SEO Optimization", "Landing Page Design", "Maintenance & Support"], tech: ["WordPress", "WooCommerce", "PHP", "Elementor", "ACF"], desc: "From blogs to full e-commerce stores, we craft powerful WordPress websites with custom themes and plugins. Our WordPress solutions are fast, secure, and easy to manage." },
  { title: "LMS / CRM / AI Solutions", tag: "Business", features: ["Learning Management System", "CRM Pipeline & Lead Tracking", "AI Chatbot Integration", "Business Automation", "Custom Admin Dashboards", "Analytics & Reporting"], tech: ["React", "Node.js", "OpenAI", "PostgreSQL", "Stripe"], desc: "Transform your business with smart software — LMS platforms for online courses, CRM systems to manage clients and leads, and AI-powered automation." },
  { title: "App Development", tag: "Mobile", features: ["Native Android Development", "Native iOS Development", "Hybrid App (React Native)", "iPhone App Development", "Firebase Backend", "App Store Publishing"], tech: ["React Native", "Swift", "Kotlin", "Firebase", "Expo"], desc: "We build high-performance mobile apps for Android and iOS — from native apps to hybrid solutions using React Native." },
  { title: "Flutter Apps", tag: "Cross-Platform", features: ["Android & iOS from One Codebase", "Firebase Integration", "REST API Support", "Offline-First Architecture", "Beautiful UI with Dart", "Play Store & App Store Ready"], tech: ["Flutter", "Dart", "Firebase", "REST API", "GetX"], desc: "Build beautiful cross-platform mobile apps with Flutter — one codebase that runs perfectly on Android and iOS." },
  { title: "Desktop Applications", tag: "Desktop", features: ["Windows & macOS Apps", "Electron.js Development", "Python Desktop Tools", "POS Systems", "Business Automation Tools", "Database Integration"], tech: ["Electron", "Python", "Tkinter", "SQLite", "React"], desc: "We build powerful desktop applications for Windows and macOS using Electron and Python." },
  { title: "Video Editing", tag: "Media", features: ["YouTube Video Editing", "Shorts & Reels Editing", "Vlog Production", "Podcast Editing & Visuals", "Motion Graphics & Intros", "Color Grading & Sound Mix"], tech: ["Premiere Pro", "After Effects", "DaVinci", "Audition", "Photoshop"], desc: "From YouTube vlogs to viral Shorts and Reels, we edit videos that capture attention and grow your audience." },
  { title: "Digital Marketing & Ads", tag: "Marketing", features: ["Facebook & Instagram Ads", "Google Ads Campaigns", "SEO & Content Strategy", "Social Media Management", "Lead Generation Funnels", "Analytics & Reporting"], tech: ["Meta Ads", "Google Ads", "SEO", "Canva", "Analytics"], desc: "Grow your business with targeted digital marketing — Facebook, Instagram, and Google Ads designed to maximize ROI." },
  { title: "AI Agents", tag: "AI Agents", features: ["Custom AI Support Agents", "Lead Qualification Agents", "Workflow & Task Automation", "AI Voice & Chat Assistants", "API & CRM Integrations", "Multi-Step Reasoning Agents"], tech: ["OpenAI", "LangChain", "Python", "Vector DB", "n8n"], desc: "We design and deploy autonomous AI agents that handle support, sales, and research around the clock — connected directly to your tools, trained on your data, and built to actually get work done." },
];

// Har service ka apna rang (accent) — rgb alag rakha hai taake glow bana sakein
const accents: Record<string, { rgb: string; hex: string }> = {
  Web: { rgb: "99,179,237", hex: "#63b3ed" },
  WordPress: { rgb: "129,140,248", hex: "#818cf8" },
  Business: { rgb: "52,211,153", hex: "#34d399" },
  Mobile: { rgb: "251,191,36", hex: "#fbbf24" },
  "Cross-Platform": { rgb: "244,114,182", hex: "#f472b6" },
  Desktop: { rgb: "251,146,60", hex: "#fb923c" },
  Media: { rgb: "167,139,250", hex: "#a78bfa" },
  Marketing: { rgb: "247,37,133", hex: "#f72585" },
  "AI Agents": { rgb: "45,255,196", hex: "#2dffc4" },
};

/* ---------------- scroll-reveal wrapper ---------------- */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`sv-reveal ${visible ? "sv-reveal-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Services() {
  const n = services.length;
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  const select = useCallback(
    (i: number) => setActive((((i % n) + n) % n)),
    [n]
  );

  // Phone par chip ko scroll karke beech mein lao
  useEffect(() => {
    const list = listRef.current;
    const el = list?.children[active] as HTMLElement | undefined;
    if (list && el && window.innerWidth < 900) {
      list.scrollTo({
        left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  // Panel mein mouse ke peeche roshni
  const onPanelMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || pending.current) return;
    pending.current = true;
    const { clientX, clientY } = e;
    requestAnimationFrame(() => {
      const el = panelRef.current;
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${clientX - r.left}px`);
        el.style.setProperty("--my", `${clientY - r.top}px`);
      }
      pending.current = false;
    });
  };

  const s = services[active];
  const ac = accents[s.tag] ?? accents.Web;
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <>
      <style>{`

        .services-wrapper {
          background: transparent;
          padding-top: 0;
          position: relative;
        }


        /* ---------- hero ---------- */
        .services-hero { position: relative; z-index: 1; text-align: center; padding: clamp(44px, 6vw, 72px) 24px 28px; max-width: 800px; margin: 0 auto; }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px; color: #ff4da6;
          border: 1px solid rgba(255,45,141,0.3); background: rgba(255,45,141,0.06);
          padding: 7px 18px; border-radius: 100px; font-size: 13px; font-weight: 600;
          letter-spacing: 0.4px; text-transform: uppercase; margin-bottom: 20px;
          opacity: 0; animation: fadeUp 0.6s ease forwards;
        }
        .hero-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: #ff4da6; box-shadow: 0 0 8px #ff4da6; }
        .hero-title { font-family: var(--font-head, 'Syne'), sans-serif; font-size: clamp(36px, 6vw, 64px); font-weight: 800; color: white; letter-spacing: -1.5px; line-height: 1.08; margin: 0; opacity: 0; animation: fadeUp 0.6s ease 0.08s forwards; }
        .hero-title span { background: linear-gradient(135deg, #ff2d8d, #ff8cc8, #b565ff, #ff2d8d); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: gradMove 5s linear infinite; }
        .hero-sub { margin: 20px 0 0; color: #94a3b8; font-size: clamp(15px, 1.6vw, 18px); line-height: 1.7; opacity: 0; animation: fadeUp 0.6s ease 0.16s forwards; }
        .hero-count { display: inline-flex; gap: 8px; margin-top: 22px; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280; opacity: 0; animation: fadeUp 0.6s ease 0.24s forwards; }
        .hero-count b { color: #fff; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gradMove { to { background-position: 200% 50%; } }

        .sv-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
        .sv-reveal-visible { opacity: 1; transform: translateY(0); }

        /* =====================================================
           SHOWCASE: left list + right detail panel (no pictures)
           ===================================================== */
        .sv-section { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding: 8px 24px 24px; }
        .sv-layout { display: grid; grid-template-columns: 340px 1fr; gap: 28px; align-items: start; }

        /* ---- list ---- */
        .sv-list { position: sticky; top: 96px; display: flex; flex-direction: column; gap: 6px; }
        .sv-item {
          position: relative; display: flex; align-items: center; gap: 14px; width: 100%;
          padding: 18px 16px; border-radius: 14px; text-align: left; cursor: pointer;
          background: transparent; border: 1px solid transparent; color: #9aa3b2;
          font-family: inherit; transition: background .3s ease, border-color .3s ease, color .3s ease, transform .3s ease;
        }
        .sv-item:hover { background: rgba(255,255,255,0.04); color: #fff; transform: translateX(4px); }
        .sv-item.on {
          color: #fff; background: linear-gradient(90deg, rgba(var(--ac),0.16), rgba(255,255,255,0.02));
          border-color: rgba(var(--ac),0.4); transform: none;
        }
        .sv-item.on::before {
          content: ''; position: absolute; left: -1px; top: 18%; bottom: 18%; width: 3px;
          border-radius: 3px; background: rgb(var(--ac)); box-shadow: 0 0 12px rgb(var(--ac));
        }
        .sv-num { font-size: 12px; font-weight: 700; letter-spacing: 1px; font-variant-numeric: tabular-nums; opacity: 0.55; min-width: 22px; }
        .sv-item.on .sv-num { opacity: 1; color: rgb(var(--ac)); }
        .sv-name { font-size: 14.5px; font-weight: 600; line-height: 1.3; }

        /* ---- panel ---- */
        .sv-panel {
          --mx: 50%; --my: 0%;
          position: relative; overflow: hidden; border-radius: 26px; min-height: 560px;
          background: linear-gradient(160deg, rgba(20,16,30,0.92), rgba(10,8,16,0.92));
          border: 1px solid rgba(var(--ac),0.28);
          box-shadow: 0 30px 80px -30px rgba(var(--ac),0.35), inset 0 1px 0 rgba(255,255,255,0.06);
          transition: border-color .5s ease, box-shadow .5s ease;
        }
        .sv-panel::before {
          content: ''; position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(480px circle at var(--mx) var(--my), rgba(var(--ac),0.16), transparent 70%);
        }
        .sv-bignum {
          position: absolute; right: 28px; top: 6px; font-size: clamp(110px, 16vw, 200px); font-weight: 900;
          line-height: 1; letter-spacing: -6px; pointer-events: none; user-select: none;
          color: transparent; -webkit-text-stroke: 1.5px rgba(var(--ac),0.22);
          animation: numIn .6s cubic-bezier(.16,1,.3,1) both;
        }
        .sv-inner { position: relative; padding: 40px 40px 34px; animation: panelIn .5s cubic-bezier(.16,1,.3,1) both; }
        @keyframes panelIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes numIn { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: none; } }

        .sv-top { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; }
        .sv-tag {
          padding: 5px 14px; border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: .4px;
          color: rgb(var(--ac)); background: rgba(var(--ac),0.12); border: 1px solid rgba(var(--ac),0.35);
        }
        .sv-title { font-family: var(--font-head, 'Syne'), sans-serif; margin: 0 0 14px; font-size: clamp(26px, 3.4vw, 40px); font-weight: 800; letter-spacing: -1px; line-height: 1.12; color: #fff; max-width: 560px; }
        .sv-desc { margin: 0 0 30px; max-width: 600px; font-size: 15.5px; line-height: 1.8; color: #a3adbd; }

        .sv-label { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: rgb(var(--ac)); }
        .sv-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(var(--ac),0.4), transparent); }

        .sv-feats { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px; margin-bottom: 30px; }
        .sv-feat {
          display: flex; align-items: center; gap: 11px; padding: 11px 14px; border-radius: 12px;
          background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.06);
          font-size: 13.5px; color: #d5dbe6; transition: border-color .25s ease, background .25s ease, transform .25s ease;
          opacity: 0; animation: panelIn .45s cubic-bezier(.16,1,.3,1) forwards; animation-delay: calc(var(--i) * 55ms + 120ms);
        }
        .sv-feat:hover { border-color: rgba(var(--ac),0.45); background: rgba(var(--ac),0.07); transform: translateY(-2px); }
        .sv-check { width: 22px; height: 22px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%; background: rgba(var(--ac),0.18); color: rgb(var(--ac)); }

        .sv-tech { display: flex; flex-wrap: wrap; gap: 8px; }
        .sv-pill {
          padding: 6px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 500;
          color: #e5e9f2; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          transition: all .25s ease; opacity: 0; animation: panelIn .4s ease forwards; animation-delay: calc(var(--i) * 45ms + 420ms);
        }
        .sv-pill:hover { color: rgb(var(--ac)); border-color: rgba(var(--ac),0.5); background: rgba(var(--ac),0.1); }

        /* ---- footer controls ---- */
        .sv-foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 34px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,0.07); }
        .sv-progress { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden; }
        .sv-progress i { display: block; height: 100%; border-radius: 3px; background: linear-gradient(90deg, rgba(var(--ac),0.5), rgb(var(--ac))); transition: width .5s cubic-bezier(.16,1,.3,1); }
        .sv-count { min-width: 64px; text-align: center; color: #94a3b8; font-size: 13px; font-weight: 600; letter-spacing: 1px; font-variant-numeric: tabular-nums; }
        .sv-count b { color: #fff; }
        .sv-btns { display: flex; gap: 10px; }
        .sv-btn {
          width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.14); color: #fff; transition: all .25s ease;
        }
        .sv-btn:hover { background: rgb(var(--ac)); border-color: rgb(var(--ac)); color: #000; box-shadow: 0 0 22px rgba(var(--ac),0.5); transform: scale(1.08); }

        /* ---------- tablet / mobile ---------- */
        @media (max-width: 900px) {
          .sv-layout { grid-template-columns: 1fr; gap: 18px; }
          .sv-list {
            position: static; flex-direction: row; overflow-x: auto; gap: 8px; padding: 4px 2px 10px;
            scrollbar-width: none; scroll-snap-type: x proximity; margin: 0 -24px; padding-left: 24px; padding-right: 24px;
          }
          .sv-list::-webkit-scrollbar { display: none; }
          .sv-item { width: auto; flex-shrink: 0; scroll-snap-align: center; padding: 10px 14px; border-color: rgba(255,255,255,0.08); }
          .sv-item:hover { transform: none; }
          .sv-item.on::before { display: none; }
          .sv-num { display: none; }
          .sv-name { white-space: nowrap; font-size: 13.5px; }
          .sv-panel { min-height: 0; }
          .sv-inner { padding: 28px 22px 24px; }
        }
        @media (max-width: 560px) {
          .sv-section { padding: 0 16px 16px; }
          .sv-list { margin: 0 -16px; padding-left: 16px; padding-right: 16px; }
          .sv-feats { grid-template-columns: 1fr; }
          .sv-bignum { font-size: 110px; right: 14px; }
          .sv-desc { font-size: 14.5px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-title span { animation: none !important; }
          .sv-reveal { opacity: 1; transform: none; transition: none; }
          .hero-eyebrow, .hero-title, .hero-sub, .hero-count, .sv-inner, .sv-feat, .sv-pill, .sv-bignum { opacity: 1; animation: none; }
        }
      `}</style>

      <div className="services-wrapper">

        {/* ---------- Hero ---------- */}
        <div className="services-hero">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            What We Offer
          </div>
          <h1 className="hero-title">
            Our <span>Services</span>
          </h1>
          <p className="hero-sub">
            End-to-end digital solutions, from websites and apps to AI-powered
            automation, built with the tools and craft your business deserves.
            Pick a service to see exactly what is included.
          </p>
          <div className="hero-count">
            <b>{pad(n)}</b> services · one team
          </div>
        </div>

        {/* ---------- Showcase ---------- */}
        <div className="sv-section">
          <Reveal>
            <div className="sv-layout" style={{ "--ac": ac.rgb } as CSSProperties}>
              {/* list */}
              <div className="sv-list" ref={listRef} role="tablist" aria-label="Services">
                {services.map((sv, i) => {
                  const a = accents[sv.tag] ?? accents.Web;
                  return (
                    <button
                      key={sv.title}
                      role="tab"
                      aria-selected={i === active}
                      className={`sv-item${i === active ? " on" : ""}`}
                      style={{ "--ac": a.rgb } as CSSProperties}
                      onClick={() => select(i)}
                      onMouseEnter={(e) => {
                        // Desktop par hover karte hi service badal jaye
                        if (window.innerWidth >= 900 && e.currentTarget.matches(":hover")) select(i);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" || e.key === "ArrowRight") select(i + 1);
                        if (e.key === "ArrowUp" || e.key === "ArrowLeft") select(i - 1);
                      }}
                    >
                      <span className="sv-num">{pad(i + 1)}</span>
                      <span className="sv-name">{sv.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* detail panel */}
              <div className="sv-panel" ref={panelRef} onPointerMove={onPanelMove} role="tabpanel">
                <div className="sv-bignum" key={`n-${active}`} aria-hidden="true">
                  {pad(active + 1)}
                </div>

                <div className="sv-inner" key={active}>
                  <div className="sv-top">
                    <span className="sv-tag">{s.tag}</span>
                  </div>

                  <h2 className="sv-title">{s.title}</h2>
                  <p className="sv-desc">{s.desc}</p>

                  <div className="sv-label">What&apos;s included</div>
                  <div className="sv-feats">
                    {s.features.map((f, i) => (
                      <div className="sv-feat" key={f} style={{ "--i": i } as CSSProperties}>
                        <span className="sv-check">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="sv-label">Technologies</div>
                  <div className="sv-tech">
                    {s.tech.map((t, i) => (
                      <span className="sv-pill" key={t} style={{ "--i": i } as CSSProperties}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="sv-foot">
                    <div className="sv-count">
                      <b>{pad(active + 1)}</b> / {pad(n)}
                    </div>
                    <div className="sv-progress">
                      <i style={{ width: `${((active + 1) / n) * 100}%` }} />
                    </div>
                    <div className="sv-btns">
                      <button className="sv-btn" aria-label="Previous service" onClick={() => select(active - 1)}>
                        <ChevronLeft size={18} />
                      </button>
                      <button className="sv-btn" aria-label="Next service" onClick={() => select(active + 1)}>
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}