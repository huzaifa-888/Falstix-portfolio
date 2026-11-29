"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, ImagePlus, Lock, LogOut, Plus, Trash2, Loader2, Check, ArrowLeft } from "lucide-react";
import { CATEGORY_OPTIONS, type Category, type CustomProject } from "../lib/types";
import "./admin.css";

type Toast = { kind: "ok" | "err"; text: string } | null;

export default function AdminPage() {
  const [auth, setAuth] = useState<"loading" | "out" | "in">("loading");
  const [toast, setToast] = useState<Toast>(null);
  const [projects, setProjects] = useState<CustomProject[]>([]);

  const say = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const loadProjects = useCallback(async () => {
    try {
      const r = await fetch("/api/projects", { cache: "no-store" });
      const d = await r.json();
      setProjects(d.projects ?? []);
    } catch {
      setProjects([]);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setAuth(d.authenticated ? "in" : "out");
        if (d.authenticated) loadProjects();
      })
      .catch(() => setAuth("out"));
  }, [loadProjects]);

  return (
    <div className="adm-page">
      <div className="adm-bg" aria-hidden />
      <AnimatePresence mode="wait">
        {auth === "loading" && (
          <motion.div key="l" className="adm-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Loader2 className="adm-spin" size={28} />
          </motion.div>
        )}
        {auth === "out" && (
          <Login
            key="login"
            onSuccess={() => {
              setAuth("in");
              loadProjects();
            }}
          />
        )}
        {auth === "in" && (
          <Dashboard
            key="dash"
            projects={projects}
            say={say}
            reload={loadProjects}
            onLogout={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              setAuth("out");
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className={`adm-toast ${toast.kind}`}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {toast.kind === "ok" ? <Check size={16} /> : null}
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------- Login ---------------------------------- */
function Login({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pw || busy) return;
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const d = await r.json();
      if (!r.ok) setErr(d.error || "Could not log in.");
      else onSuccess();
    } catch {
      setErr("Network error. Try again.");
    }
    setBusy(false);
  };

  return (
    <motion.div className="adm-center" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <form className="adm-card adm-login" onSubmit={submit}>
        <div className="adm-lock"><Lock size={22} /></div>
        <h1>Admin login</h1>
        <p className="adm-muted">Enter the password to manage your projects.</p>

        <label className="adm-label" htmlFor="pw">Password</label>
        <div className="adm-pw">
          <input
            id="pw"
            className="adm-input"
            type={show ? "text" : "password"}
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            autoComplete="current-password"
            autoFocus
            placeholder="Enter password"
          />
          <button type="button" className="adm-eye" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <AnimatePresence>
          {err && (
            <motion.p className="adm-error" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              {err}
            </motion.p>
          )}
        </AnimatePresence>

        <button className="adm-btn" type="submit" disabled={busy || !pw}>
          {busy ? <Loader2 className="adm-spin" size={18} /> : null}
          {busy ? "Checking…" : "Log in"}
        </button>
        <a className="adm-back" href="/"><ArrowLeft size={14} /> Back to website</a>
      </form>
    </motion.div>
  );
}

/* -------------------------------- Dashboard -------------------------------- */
function Dashboard({
  projects,
  say,
  reload,
  onLogout,
}: {
  projects: CustomProject[];
  say: (k: "ok" | "err", t: string) => void;
  reload: () => Promise<void>;
  onLogout: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("web");
  const [link, setLink] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (f?: File | null) => {
    if (!f) return;
    if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(f.type)) return say("err", "Picture must be JPG, PNG or WebP.");
    if (f.size > 12 * 1024 * 1024) return say("err", "Picture is larger than 12 MB.");
    setFile(f);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!file) return say("err", "Please choose a project picture.");
    setBusy(true);
    const fd = new FormData();
    fd.set("title", title);
    fd.set("description", description);
    fd.set("category", category);
    fd.set("link", link);
    fd.set("image", file);
    try {
      const r = await fetch("/api/projects", { method: "POST", body: fd });
      const d = await r.json();
      if (!r.ok) say("err", d.error || "Could not add the project.");
      else {
        say("ok", "Project added — it is live on your website.");
        setTitle("");
        setDescription("");
        setLink("");
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
        await reload();
      }
    } catch {
      say("err", "Network error. Try again.");
    }
    setBusy(false);
  };

  const remove = async (p: CustomProject) => {
    if (!window.confirm(`Delete “${p.title}”? This cannot be undone.`)) return;
    setDeleting(p.id);
    try {
      const r = await fetch(`/api/projects/${p.id}`, { method: "DELETE" });
      if (r.ok) {
        say("ok", "Project deleted.");
        await reload();
      } else say("err", (await r.json()).error || "Could not delete.");
    } catch {
      say("err", "Network error. Try again.");
    }
    setDeleting(null);
  };

  return (
    <motion.div className="adm-wrap" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <header className="adm-head">
        <div>
          <h1>Project manager</h1>
          <p className="adm-muted">Add a project and it appears in the Projects section of your website.</p>
        </div>
        <div className="adm-head-actions">
          <a className="adm-ghost" href="/#projects"><ArrowLeft size={15} /> View website</a>
          <button className="adm-ghost" onClick={onLogout}><LogOut size={15} /> Log out</button>
        </div>
      </header>

      <div className="adm-grid">
        <form className="adm-card" onSubmit={submit}>
          <h2>Add new project</h2>

          <span className="adm-label">Project picture</span>
          <div
            className={`adm-drop${drag ? " drag" : ""}${preview ? " has" : ""}`}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
            role="button"
            tabIndex={0}
            aria-label="Choose project picture"
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Preview" />
            ) : (
              <div className="adm-drop-empty">
                <ImagePlus size={28} />
                <b>Click to choose a picture</b>
                <span>or drag and drop · JPG, PNG, WebP · auto-compressed</span>
              </div>
            )}
            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {preview && <button type="button" className="adm-link" onClick={() => { setFile(null); if (inputRef.current) inputRef.current.value = ""; }}>Remove picture</button>}

          <label className="adm-label" htmlFor="title">Project name</label>
          <input id="title" className="adm-input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} required placeholder="e.g. Restaurant Website" />

          <label className="adm-label" htmlFor="desc">Description <span className="adm-count">{description.length}/600</span></label>
          <textarea id="desc" className="adm-input adm-ta" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={600} minLength={10} required placeholder="What did you build, and what was the result?" />

          <span className="adm-label">Category</span>
          <div className="adm-cats" role="radiogroup" aria-label="Category">
            {CATEGORY_OPTIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={category === c.id}
                className={`adm-chip${category === c.id ? " on" : ""}`}
                onClick={() => setCategory(c.id)}
              >
                {category === c.id && <motion.span layoutId="adm-chip" className="adm-chip-bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          <label className="adm-label" htmlFor="link">Live link or video link <span className="adm-count">optional</span></label>
          <input id="link" className="adm-input" type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://" />

          <button className="adm-btn" type="submit" disabled={busy}>
            {busy ? <Loader2 className="adm-spin" size={18} /> : <Plus size={18} />}
            {busy ? "Adding…" : "Add project"}
          </button>
        </form>

        <section className="adm-card">
          <h2>Added from admin <span className="adm-count">{projects.length}</span></h2>
          {projects.length === 0 ? (
            <div className="adm-empty">
              <p>No projects yet.</p>
              <span>Fill in the form and your first project will show up here.</span>
            </div>
          ) : (
            <ul className="adm-list">
              <AnimatePresence initial={false}>
                {projects.map((p) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                    <div className="adm-thumb">
                      <Image src={p.img} alt="" fill sizes="72px" unoptimized />
                    </div>
                    <div className="adm-meta">
                      <b>{p.title}</b>
                      <span>{p.label}</span>
                    </div>
                    <button className="adm-del" onClick={() => remove(p)} disabled={deleting === p.id} aria-label={`Delete ${p.title}`}>
                      {deleting === p.id ? <Loader2 className="adm-spin" size={16} /> : <Trash2 size={16} />}
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
          <p className="adm-note">Projects already in the code (like “Creative Landing Page”) are not listed here.</p>
        </section>
      </div>
    </motion.div>
  );
}
