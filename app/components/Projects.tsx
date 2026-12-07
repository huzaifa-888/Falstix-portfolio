"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { projects as staticProjects, type CategoryId, type Project } from "../data/projects";
import type { CustomProject } from "../lib/types";

const categories: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web" },
  { id: "app", label: "Apps" },
  { id: "video", label: "Video" },
  { id: "marketing", label: "Marketing" },
  { id: "ai-agent", label: "AI Agents" },
];

const notes: Record<CategoryId, string> = {
  all: "Websites, apps, video edits, campaigns and AI automations, all in one place.",
  web: "Fast, responsive websites designed to look sharp and turn visitors into customers.",
  app: "Mobile and desktop apps with clean interfaces and workflows made for real-world use.",
  video: "YouTube, Reels, podcasts and cinematic edits, paced for viewer retention.",
  marketing: "Paid ads and social growth strategies focused on results you can measure.",
  "ai-agent": "Automation agents that handle emails, posting, support chats and bookings.",
};


// Animation styles live here so only this file needs to be replaced.
const animCss = `
  .pj-wrap { --ease: cubic-bezier(.22, 1, .36, 1); }
  /* cards: hidden until they scroll into view, then rise in one by one */
  .pj { animation: none; }
  .pj:not(.in) { opacity: 0; }
  .pj.in { animation: pjRise 1s var(--ease) var(--dl, 0s) backwards; }
  .pj.in .pj-img img { animation: pjZoom 1.4s var(--ease) var(--dl, 0s) backwards; }
  @keyframes pjRise { from { opacity: 0; transform: translateY(44px) scale(.96); } to { opacity: 1; transform: none; } }
  @keyframes pjZoom { from { transform: scale(1.18); } to { transform: scale(1); } }
  /* soft shine that sweeps over the picture when a card appears */
  .pj-img::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.35) 50%, transparent 65%); transform: translateX(-120%); }
  .pj.in .pj-img::after { animation: pjShine 1.4s ease calc(var(--dl, 0s) + .35s) 1 both; }
  @keyframes pjShine { to { transform: translateX(120%); } }
  .pj-body > * { transition: transform .35s var(--ease); }
  .pj:hover .pj-body h3 { transform: translateX(4px); }
  /* filter pills + note */
  .filters .fbtn { animation: pjPill .8s var(--ease) calc(var(--p, 0) * 70ms) backwards; }
  @keyframes pjPill { from { opacity: 0; transform: translateY(14px) scale(.94); } to { opacity: 1; transform: none; } }
  .fnote-in { animation: pjNote .6s var(--ease) both; }
  @keyframes pjNote { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @media (max-width: 600px) { .pj { --dl: 0s !important; } }
  @media (scripting: none) { .pj:not(.in) { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .pj:not(.in) { opacity: 1; }
    .pj.in, .pj.in .pj-img img, .pj.in .pj-img::after, .filters .fbtn, .fnote-in { animation: none; }
  }
`;

// One card. It fades/slides in the first time it is scrolled into view.
function ProjectCard({ p, i, onClick }: { p: Project; i: number; onClick: (p: Project) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [seen, setSeen] = useState(false);
  const href = p.link ?? p.video;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      className={`card pj${seen ? " in" : ""}`}
      style={{ "--dl": `${(i % 3) * 0.14}s` } as React.CSSProperties}
      onClick={() => onClick(p)}
      aria-label={`${p.title}: ${href ? "open project" : "view details"}`}
    >
      <div className="pj-img">
        <Image src={p.img} alt="" fill sizes="(max-width: 600px) 92vw, (max-width: 960px) 46vw, 370px" unoptimized={p.custom} loading={i < 3 ? "eager" : "lazy"} />
        {p.custom && <span className="pj-new">New</span>}
      </div>
      <div className="pj-body">
        <span className="pj-label">{p.label}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <span className="pj-act">{p.link ? "Visit live site" : p.video ? "Watch demo" : "View details"} <ArrowUpRight size={16} /></span>
      </div>
    </button>
  );
}

export default function Projects() {
  const [active, setActive] = useState<CategoryId>("all");
  const [custom, setCustom] = useState<Project[]>([]);
  const [open, setOpen] = useState<Project | null>(null);

  // Projects added from /admin
  useEffect(() => {
    let alive = true;
    fetch("/api/projects", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { projects: [] }))
      .then((d: { projects?: CustomProject[] }) => {
        if (!alive) return;
        setCustom((d.projects ?? []).map((p) => ({ img: p.img, title: p.title, description: p.description, category: p.category, label: p.label, link: p.link, custom: true })));
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  const all = [...custom, ...staticProjects];
  const list = active === "all" ? all : all.filter((p) => p.category === active);
  const count = (id: CategoryId) => (id === "all" ? all.length : all.filter((p) => p.category === id).length);

  // One click: open the link directly, or show details when there is no link.
  const click = (p: Project) => {
    const href = p.link ?? p.video;
    if (href) window.open(href, "_blank", "noopener,noreferrer");
    else setOpen(p);
  };

  return (
    <section id="projects" className="section tint pj-wrap">
      <style>{animCss}</style>
      <div className="container">
        <div className="head" data-r>
          <span className="eyebrow">Our work</span>
          <h2 className="h2">Selected <em>projects</em></h2>
          <p className="lead">Every project is built with care for design, speed and real business results.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c, ci) => (
            <button key={c.id} style={{ "--p": ci } as React.CSSProperties} className={`fbtn${active === c.id ? " on" : ""}`} aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
              {c.label}<small>{count(c.id)}</small>
            </button>
          ))}
        </div>
        <p className="fnote fnote-in" key={`note-${active}`} aria-live="polite">{notes[active]}</p>
      <div className="grid-3" key={`grid-${active}`}>
          {list.map((p, i) => (
            <ProjectCard key={`${p.custom ? "c" : "s"}-${p.title}`} p={p} i={i} onClick={click} />
          ))}
        </div>
      </div>

      {open && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div className="modal-box" role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpen(null)} aria-label="Close" autoFocus><X size={18} /></button>
            <div className="modal-img"><Image src={open.img} alt={open.title} fill sizes="(max-width: 720px) 100vw, 450px" unoptimized={open.custom} /></div>
            <div className="modal-body">
              <span className="pj-label">{open.label}</span>
              <h3>{open.title}</h3>
              <p>{open.description}</p>
              <a href="#contact" className="btn btn-primary" onClick={() => setOpen(null)}>Start a similar project</a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
