"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import type { CustomProject } from "../lib/types";

// ---------- Types ----------
type CategoryId = "all" | "web" | "app" | "video" | "marketing" | "ai-agent";

type Project = {
  img: string;
  title: string;
  description: string;
  category: Exclude<CategoryId, "all">;
  label: string;
  link?: string;
  video?: string;
  custom?: boolean;
};

// ---------- Categories ----------
const categories: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Web Projects" },
  { id: "app", label: "App Projects" },
  { id: "video", label: "Video Editing" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "ai-agent", label: "AI Agents" },
];

// ---------- Projects Data ----------
const projects: Project[] = [
  // Web Projects
  {
    img: "/w01.jpg",
    title: "Creative Landing Page",
    description:
      "Modern responsive website built with Next.js featuring smooth animations, mobile-first design, and conversion-focused layout for maximum results.",
    category: "web",
    label: "Web Design",
    link: "https://e-com-w-git-main-huzaifa-888s-projects.vercel.app",
  },
  {
    img: "/w4.jpg",
    title: "Business Website",
    description:
      "Full-featured online store with product listings, cart functionality, and a streamlined checkout experience built for real-world sales.",
    category: "web",
    label: "Corporate",
    link: "https://piz-4ltm9cv9d-quranhosting60-bots-projects.vercel.app",
  },
  {
    img: "/im.jpg",
    title: "WhatsApp Privacy Tool",
    description:
      "Hide phone numbers on WhatsApp Web and block sending numbers in messages — simple, automatic privacy protection.",
    category: "web",
    label: "Privacy Tool",
    video: "https://drive.google.com/file/d/10mtj9WMwoWyfIgLAyhyUFlLfN3MLNy1G/view?usp=drive_link",
  },
  {
    img: "/web.jpg",
    title: "Roofing & Shades Business Website",
    description:
      "Professional business website for a roofing tiles and shades company, built to showcase services and support Google Ads campaigns with a custom domain and business email setup.",
    category: "web",
    label: "Business Website",
    link: "https://www.qameedomuzalat.store",
  },

  // App Projects
  {
    img: "/a01.jpg",
    title: "Task Manager App",
    description:
      "Cross-platform app with cloud sync, real-time collaboration, and smart reminders designed to keep teams organized and on track.",
    category: "app",
    label: "Mobile App",
    video: "https://youtube.com/shorts/s1cPZ9GIxjM?si=syjveFvbzmabf3iv",
  },
  {
    img: "/a02.jpg",
    title: "Productivity App",
    description:
      "Daily habit and goal tracking with analytics dashboard, streak system, and weekly reports for highly focused individuals.",
    category: "app",
    label: "Productivity",
    video: "https://youtube.com/shorts/D558TdNEfX8?si=ULWLv8HrIrmuKPj4",
  },
  {
    img: "/desk.jpg",
    title: "Inventory Desktop App",
    description:
      "Robust stock management system with barcode scanning, low-stock alerts, and detailed reporting for small to mid-size businesses.",
    category: "app",
    label: "Desktop App",
    video: "https://youtu.be/rKAReNowzZ4?si=LoMkM3KaQ8hJ5dQw",
  },

  // Video Projects
  {
    img: "/v1.jpg",
    title: "YouTube Editing",
    description:
      "Professional long-form edit with dynamic cuts, motion graphics, color grading, and pacing optimized for viewer retention.",
    category: "video",
    label: "YouTube",
    video:
      "https://drive.google.com/file/d/1XbmzQOJQTxfOUjqUpRniVTlltXRkebO7/view?usp=drivesdk",
  },
  {
    img: "/v2.jpg",
    title: "Reels Editing",
    description:
      "High-energy short-form reels crafted for virality with fast cuts, trending audio sync, and hook-first storytelling structure.",
    category: "video",
    label: "Short Form",
    video:
      "https://drive.google.com/file/d/1h6SU3dp864Qi4u3aOb4aTciG4AhzSWSn/view?usp=drivesdk",
  },
  {
    img: "/v3.jpg",
    title: "Podcast Editing",
    description:
      "Podcast-to-shorts conversion pipeline — clipping highlights, adding captions, and formatting for all major short-form platforms.",
    category: "video",
    label: "Podcast",
    video:
      "https://drive.google.com/file/d/1js1Xt9hKFGYFH3MEd8YCI1hshfv3UGKJ/view?usp=drivesdk",
  },
  {
    img: "/v4.jpg",
    title: "Nature Editing",
    description:
      "Cinematic documentary edit with LUT-based color grading, ambient sound design, and seamless transitions for premium storytelling.",
    category: "video",
    label: "Cinematic",
    video:
      "https://drive.google.com/file/d/1CL4yO-VGHVri84RodMrEN6wKcr0FPiaO/view?usp=drivesdk",
  },

  // Marketing Projects
  {
    img: "/D1.jpeg",
    title: "Ad Campaign",
    description:
      "End-to-end Meta & Google Ads management — audience targeting, creative A/B testing, and budget optimization to drive measurable ROI.",
    category: "marketing",
    label: "Paid Ads",
  },
  {
    img: "/d2.jpeg",
    title: "Social Media Growth",
    description:
      "Data-driven brand scaling strategy covering content planning, engagement frameworks, and platform-specific growth playbooks.",
    category: "marketing",
    label: "Social Media",
  },

  // AI Agent Projects
  {
    img: "/A1.jpg",
    title: "Auto Email-Marketing AI-Agent",
    description:
      "An AI agent that writes, personalizes, and sends high-converting email campaigns automatically — no manual copywriting or scheduling needed.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/10yDZPCfYjVaJJkmV18W-kyfJgT2qb5yH/view?usp=drive_link",
  },
  {
    img: "/A2.jpg",
    title: "Auto Posting on Instagram AI-Agent",
    description:
      "An AI agent that auto-generates captions and posts to Instagram on schedule — no manual posting required.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/1_UgjKYJ7jJy3_Wqjrhd5TkgS406dVjLE/view?usp=drive_link",
  },
  {
    img: "/A3.jpg",
    title: "WhatsApp Customer Support AI Agent",
    description:
      "An AI agent that auto-replies and follows up with customers on WhatsApp — so no chat ever goes unanswered.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/1Z4-mUiMFEbxazpBweTYzX8K1vKHW890j/view?usp=drive_link",
  },
  {
    img: "/A4.jpg",
    title: "Hospital Appointment AI Agent",
    description:
      "An AI agent that books, reschedules, and cancels hospital appointments automatically — no front-desk staff needed.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/19anIvUTgA6yHEB2aNpD1rTXbHWLR5Kaw/view?usp=drive_link",
  },
];

// ---------- Category intro text ----------
const categoryInfo: Record<CategoryId, string> = {
  all: "Everything I've built in one place: websites, apps, video edits, campaigns and AI automations.",
  web: "Fast, responsive websites built with Next.js, designed to look sharp and turn visitors into customers.",
  app: "Mobile and desktop apps with clean interfaces, cloud sync and workflows made for real-world use.",
  video: "YouTube, Reels, podcasts and cinematic edits, paced for viewer retention and polished frame by frame.",
  marketing: "Paid ads and social growth strategies focused on results you can actually measure.",
  "ai-agent": "Automation agents that handle emails, posting, support chats and bookings on autopilot.",
};

// ---------- Styles ----------
const styles = `
  .pf-root {
    --pf-magenta: #f72585;
    --pf-border: rgba(255, 255, 255, 0.09);
    --pf-muted: #9a9aa5;
    position: relative;
    background: transparent; color: #f2f2f2; font-family: var(--font-body, 'DM Sans'), sans-serif;
  }
  .pf-root *, .pf-root *::before, .pf-root *::after { box-sizing: border-box; }

  /* ---------- Header ---------- */
  .pf-header { position: relative; max-width: 900px; margin: 0 auto; padding: clamp(44px, 6vw, 72px) 24px 0; text-align: center; }
  .pf-header h1 {
    margin: 0 0 18px; font-family: var(--font-head, 'Syne'), sans-serif; font-weight: 800;
    font-size: clamp(32px, 5.5vw, 54px); line-height: 1.12; letter-spacing: -1px; color: #fff;
  }
  .pf-header h1 em {
    font-style: normal;
    background: linear-gradient(90deg, #f72585, #ff7ab8, #b565ff, #f72585); background-size: 200% 100%;
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    animation: pfGradient 6s linear infinite;
  }
  @keyframes pfGradient { to { background-position: 200% 50%; } }
  .pf-lead { max-width: 620px; margin: 0 auto; font-size: 17px; font-weight: 300; line-height: 1.75; color: var(--pf-muted); }

  .pf-stats { display: flex; justify-content: center; margin: 36px 0 0; padding: 0; }
  .pf-stat { display: flex; flex-direction: column-reverse; min-width: 130px; padding: 0 28px; }
  .pf-stat + .pf-stat { border-left: 1px solid var(--pf-border); }
  .pf-stat dd { margin: 0; font-family: var(--font-head, 'Syne'), sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #fff; }
  .pf-stat dt { font-size: 13px; color: var(--pf-muted); }

  /* ---------- Filters ---------- */
  .pf-filter-wrap { position: relative; max-width: 1200px; margin: 0 auto; padding: 32px 24px 0; text-align: center; }
  .pf-filters {
    display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 4px; padding: 6px;
    border-radius: 28px; background: rgba(255,255,255,0.04); border: 1px solid var(--pf-border);
  }
  .pf-chip {
    position: relative; display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px;
    border: 0; border-radius: 999px; background: transparent; cursor: pointer; white-space: nowrap;
    font: inherit; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.72); transition: color .25s ease;
  }
  .pf-chip:hover { color: #fff; }
  .pf-chip.active { color: #0a0207; }
  .pf-chip-bg { position: absolute; inset: 0; border-radius: 999px; background: var(--pf-magenta); box-shadow: 0 6px 22px rgba(247,37,133,0.4); }
  .pf-chip-text, .pf-chip-count { position: relative; }
  .pf-chip-count { font-size: 12px; font-weight: 500; opacity: 0.65; }
  .pf-blurb { max-width: 560px; min-height: 0; margin: 16px auto 0; font-size: 14.5px; font-weight: 300; line-height: 1.7; color: var(--pf-muted); }

  /* ---------- Grid ---------- */
  .pf-grid {
    position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;
    max-width: 1200px; margin: 0 auto; padding: 24px 24px 40px; list-style: none;
  }
  .pf-card {
    position: relative; display: flex; flex-direction: column; width: calc((100% - 60px) / 4); overflow: hidden;
    border-radius: 18px; background: #0f0d12; border: 1px solid var(--pf-border);
    transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
  }
  .pf-card:hover, .pf-card:focus-within {
    transform: translateY(-4px); border-color: rgba(247,37,133,0.55); box-shadow: 0 22px 50px -22px rgba(247,37,133,0.6);
  }
  .pf-media { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #17141c; }
  .pf-media img { object-fit: cover; transition: transform .6s cubic-bezier(.16,1,.3,1); }
  .pf-card:hover .pf-media img { transform: scale(1.04); }

  .pf-body { display: flex; flex-direction: column; flex: 1; padding: 18px 18px 20px; }
  .pf-label { font-size: 12px; font-weight: 600; color: var(--pf-magenta); }
  .pf-body h2 { margin: 6px 0 8px; font-family: var(--font-head, 'Syne'), sans-serif; font-size: 19px; font-weight: 600; line-height: 1.3; color: #fff; }
  .pf-body p { margin: 0 0 18px; font-size: 13.5px; font-weight: 300; line-height: 1.65; color: var(--pf-muted); }
  .pf-action {
    margin-top: auto; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; cursor: pointer; background: transparent; font-family: inherit; padding: 11px 14px; border-radius: 999px; text-align: center;
    font-size: 13px; font-weight: 700; text-decoration: none; color: #fff;
    border: 1px solid rgba(247,37,133,0.5); transition: background-color .25s ease, color .25s ease;
  }
  /* poora card clickable */
  .pf-action::after { content: ''; position: absolute; inset: 0; }
  .pf-card:hover .pf-action { background: var(--pf-magenta); color: #0a0207; }
  .pf-badge { position: absolute; top: 12px; left: 12px; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; color: #fff; background: rgba(247,37,133,0.9); }

  /* ---------- Detail modal ---------- */
  .pf-modal { position: fixed; inset: 0; z-index: 300; display: grid; place-items: center; padding: 16px; background: rgba(5,5,8,0.82); backdrop-filter: blur(8px); }
  .pf-modal-box { position: relative; width: min(100%, 860px); max-height: calc(100svh - 32px); overflow: auto; display: grid; grid-template-columns: 1.05fr 1fr; border-radius: 22px; background: #14141c; border: 1px solid var(--pf-border); box-shadow: 0 40px 100px -30px rgba(0,0,0,0.9); }
  .pf-modal-img { position: relative; min-height: 340px; background: #17141c; }
  .pf-modal-img img { object-fit: cover; }
  .pf-modal-body { display: flex; flex-direction: column; padding: 32px 28px 28px; }
  .pf-modal-body h3 { margin: 6px 0 12px; font-family: var(--font-head, 'Syne'), sans-serif; font-size: 1.5rem; line-height: 1.2; color: #fff; }
  .pf-modal-body p { margin: 0 0 24px; font-size: 14.5px; line-height: 1.75; color: var(--pf-muted); }
  .pf-modal-cta { margin-top: auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 18px; border-radius: 999px; background: var(--pf-magenta); color: #fff; font-weight: 700; font-size: 14px; text-decoration: none; transition: background .2s, transform .2s; }
  .pf-modal-cta:hover { background: #e01a76; transform: translateY(-2px); }
  .pf-modal-close { position: absolute; top: 12px; right: 12px; z-index: 2; width: 38px; height: 38px; display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(0,0,0,0.6); color: #fff; cursor: pointer; transition: background .2s; }
  .pf-modal-close:hover { background: var(--pf-magenta); }
  @media (max-width: 720px) { .pf-modal-box { grid-template-columns: 1fr; } .pf-modal-img { min-height: 0; aspect-ratio: 4 / 3; } .pf-modal-body { padding: 22px 20px 22px; } }

  .pf-chip:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .pf-card:focus-within { outline: 2px solid var(--pf-magenta); outline-offset: 3px; }
  .pf-card:focus-within:not(:has(:focus-visible)) { outline: none; }
  .pf-action:focus-visible { outline: none; }

  /* ---------- Responsive ---------- */
  @media (max-width: 1080px) { .pf-card { width: calc((100% - 40px) / 3); } }
  @media (max-width: 800px) { .pf-card { width: calc((100% - 20px) / 2); } }
  @media (max-width: 560px) {
    .pf-header { padding: 40px 16px 0; }
    .pf-lead { font-size: 15px; }
    .pf-stat { min-width: 0; flex: 1; padding: 0 10px; }
    .pf-stat dd { font-size: 24px; }
    .pf-filter-wrap { padding: 28px 16px 0; }
    .pf-filters { padding: 0; background: none; border: 0; gap: 8px; }
    .pf-chip { padding: 9px 14px; font-size: 13px; border: 1px solid var(--pf-border); }
    .pf-grid { padding: 20px 16px 32px; }
    .pf-card { width: 100%; max-width: 400px; }
    .pf-media { aspect-ratio: 4 / 5; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pf-header h1 em { animation: none; }
    .pf-card, .pf-media img { transition: none; }
  }
`;

// ---------- Project Card ----------
function ProjectCard({
  project,
  priority,
  onOpen,
}: {
  project: Project;
  priority: boolean;
  onOpen: (p: Project) => void;
}) {
  const href = project.link ?? project.video;
  const label = project.link ? "Visit live site" : project.video ? "Watch demo" : "View details";
  const Icon = project.video && !project.link ? Play : project.link ? ExternalLink : null;

  // One click: open the link directly, or show the details window when there is no link.
  const handle = () => {
    if (href) window.open(href, "_blank", "noopener,noreferrer");
    else onOpen(project);
  };

  return (
    <motion.li
      className="pf-card"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pf-media">
        <Image
          src={project.img}
          alt={project.title}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 800px) 50vw, (max-width: 1080px) 33vw, 280px"
          quality={75}
          priority={priority}
          unoptimized={project.custom}
        />
        {project.custom && <span className="pf-badge">New</span>}
      </div>
      <div className="pf-body">
        <span className="pf-label">{project.label}</span>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <button type="button" className="pf-action" onClick={handle} aria-label={`${label}: ${project.title}`}>
          {Icon && <Icon size={14} />}
          {label}
        </button>
      </div>
    </motion.li>
  );
}

// ---------- Details window (for projects without a link) ----------
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const href = project.link ?? project.video;

  return (
    <motion.div
      className="pf-modal"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="pf-modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="pf-modal-close" onClick={onClose} aria-label="Close" autoFocus>
          <X size={18} />
        </button>
        <div className="pf-modal-img">
          <Image src={project.img} alt={project.title} fill sizes="(max-width: 720px) 100vw, 430px" unoptimized={project.custom} />
        </div>
        <div className="pf-modal-body">
          <span className="pf-label">{project.label}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {href && (
            <a className="pf-modal-cta" href={href} target="_blank" rel="noopener noreferrer">
              Open project <ExternalLink size={15} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------- Main Component ----------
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
        setCustom(
          (d.projects ?? []).map((p) => ({
            img: p.img,
            title: p.title,
            description: p.description,
            category: p.category,
            label: p.label,
            link: p.link,
            custom: true,
          }))
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const all = [...custom, ...projects];
  const filtered = active === "all" ? all : all.filter((p) => p.category === active);

  const countFor = (id: CategoryId) =>
    id === "all" ? all.length : all.filter((p) => p.category === id).length;

  const stats = [
    { label: "Projects", value: `${all.length}+` },
    { label: "Services", value: categories.length - 1 },
    { label: "Live demos", value: all.filter((p) => p.link || p.video).length },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <style>{styles}</style>

      <div className="pf-root">
        <motion.header
          className="pf-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Selected <em>works</em>
            <br />
            across web, app &amp; media
          </h1>
          <p className="pf-lead">
            From fast Next.js websites and cross-platform apps to cinematic video edits,
            performance marketing and AI agents. Every project is built with care for
            design, speed and real business results.
          </p>
          <dl className="pf-stats">
            {stats.map((s) => (
              <div className="pf-stat" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </motion.header>

        <div className="pf-filter-wrap">
          <div className="pf-filters" role="group" aria-label="Filter projects">
            {categories.map((c) => {
              const isActive = active === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`pf-chip${isActive ? " active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActive(c.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pf-chip-bg"
                      className="pf-chip-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="pf-chip-text">{c.label}</span>
                  <span className="pf-chip-count">{countFor(c.id)}</span>
                </button>
              );
            })}
          </div>
          <p className="pf-blurb" aria-live="polite">{categoryInfo[active]}</p>
        </div>

        <ul className="pf-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => (
              <ProjectCard
                key={`${project.custom ? "c" : "s"}-${project.title}`}
                project={project}
                priority={i < 4}
                onOpen={setOpen}
              />
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
