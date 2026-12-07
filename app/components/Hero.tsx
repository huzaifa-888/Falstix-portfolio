import Image from "next/image";
import { ArrowRight, Briefcase, ShieldCheck, ThumbsUp, Users, type LucideIcon } from "lucide-react";

const tech = ["React", "Next.js", "Flutter", "Node.js", "WordPress", "Shopify", "Python", "OpenAI", "Figma", "Premiere Pro", "Google Ads", "Meta Ads"];
const BAR_COUNT = 15;
const BAR_DURATION = 2.5;
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

// Everything that builds trust, in one row, visible without scrolling.
const trust: { Icon: LucideIcon; strong: string; rest: string }[] = [
  { Icon: ShieldCheck, strong: "USA-registered", rest: "LLC" },
  { Icon: Briefcase, strong: "30+", rest: "projects delivered" },
  { Icon: Users, strong: "10", rest: "skilled experts" },
  { Icon: ThumbsUp, strong: "100%", rest: "client satisfaction" },
];

// Hero layout styles live here, so globals.css does not need to change.
const heroCss = `
  .hero { min-height: 100svh; display: flex; flex-direction: column; padding-top: calc(var(--nav-h) + clamp(8px, 2vw, 28px)); }
  .hero .hero-grid { flex: 1; align-content: center; padding-bottom: clamp(18px, 3vw, 36px); }
  .hero h1 { font-size: clamp(2.3rem, 5.3vw, 4.2rem); }
  .hero p.sub { margin-top: 18px; }
  .hero .hero-cta { margin-top: 28px; }
  .trust { display: grid; grid-template-columns: repeat(2, auto); justify-content: start; gap: 14px 40px; margin-top: 32px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.12); }
  .trust li { display: flex; align-items: center; gap: 10px; font-size: .88rem; color: var(--on-dark-muted); }
  .trust li svg { flex-shrink: 0; color: #ff7ab8; }
  .trust li b { color: #fff; font-weight: 700; margin-right: 4px; }
  @media (max-width: 600px) { .trust { grid-template-columns: 1fr 1fr; gap: 14px 12px; } .trust li { font-size: .82rem; } }
`;

export default function Hero() {
  return (
    <section id="home" className="hero">
      <style>{heroCss}</style>

      {/* Animated gradient bars (pure CSS, GPU-friendly) */}
      <div className="hero-bars" aria-hidden>
        {Array.from({ length: BAR_COUNT }).map((_, i) => (
          <i key={i} style={{ animationDelay: `${-(i * (BAR_DURATION / BAR_COUNT) * 1.6).toFixed(2)}s` }} />
        ))}
      </div>

      <div className="container hero-grid">
        <div>
          <h1 className="intro" style={d(0)}>
            Websites, apps &amp; AI that <em>grow your business.</em>
          </h1>
          <p className="sub intro" style={d(0.14)}>
            From idea to launch, we design, build and grow digital products that bring you customers and real results.
          </p>
          {/* Only two actions above the fold */}
          <div className="hero-cta intro" style={d(0.28)}>
            <a href="#contact" className="btn btn-primary">Let&apos;s talk <ArrowRight size={18} /></a>
            <a href="#projects" className="btn btn-ghost">See our work</a>
          </div>
          <ul className="trust intro" style={d(0.42)}>
            {trust.map(({ Icon, strong, rest }) => (
              <li key={strong}><Icon size={18} /><span><b>{strong}</b>{rest}</span></li>
            ))}
          </ul>
        </div>

        <div className="hero-visual" aria-hidden>
          <div className="hv hv-1"><span className="hv-tag">Web</span><Image src="/hero-web.jpg" alt="" fill sizes="(max-width: 900px) 90vw, 480px" style={{ objectPosition: "62% 45%" }} priority /></div>
          <div className="hv hv-2"><span className="hv-tag">Marketing</span><Image src="/hero-marketing.jpg" alt="" fill sizes="(max-width: 900px) 50vw, 300px" style={{ objectPosition: "45% 50%" }} priority /></div>
          <div className="hv hv-3"><span className="hv-tag">Video</span><Image src="/hero-video.jpg" alt="" fill sizes="(max-width: 900px) 55vw, 300px" style={{ objectPosition: "50% 55%" }} /></div>
        </div>
      </div>

      <div className="marquee intro" style={d(0.6)} aria-hidden>
        <div className="marquee-track">
          {[...tech, ...tech].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </section>
  );
}
