"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "team", label: "Team" },
  { id: "about", label: "About" },
];
const ids = ["home", ...links.map((l) => l.id), "contact"];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that is currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav${solid || open ? " solid" : ""}`}>
        <div className="container">
          <a href="#home" className="nav-logo" aria-label="Falestix home">
            <Image src="/logo.png" alt="Falestix Tech Solutions" width={720} height={189} priority />
          </a>
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? "on" : ""}>
                {l.label}
              </a>
            ))}
            <a href="/blog">Blog</a>
            <a href="#contact" className="nav-cta">Contact us</a>
          </nav>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <div className={`mnav${open ? " open" : ""}`} aria-hidden={!open}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "on" : ""} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
          <a href="/blog" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Blog</a>
        <a href="#contact" className="nav-cta" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Contact us</a>
      </div>
    </>
  );
}
