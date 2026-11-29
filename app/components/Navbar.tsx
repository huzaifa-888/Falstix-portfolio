"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const pages = ["home", "services", "team", "projects", "about"];
const label = (p: string) => p.charAt(0).toUpperCase() + p.slice(1);

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with Escape, or when the screen becomes wide.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 768 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const go = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <nav className={scrolled ? "scrolled" : ""} aria-label="Main">
        <a href="#home" className="nav-logo" onClick={(e) => go(e, "home")} aria-label="Falestix home" style={{ display: "flex", alignItems: "center" }}>
          <Image
            src="/GL.png"
            alt="Falestix Logo"
            width={220}
            height={150}
            className="nav-logo-img"
            style={{ objectFit: "contain", display: "block", height: "clamp(36px, 6vw, 52px)", width: "auto", maxWidth: "150px" }}
            priority
          />
        </a>

        <ul className="nav-links">
          {pages.map((p) => (
            <li key={p}>
              <a href={`#${p}`} className={activePage === p ? "active" : ""} aria-current={activePage === p ? "true" : undefined} onClick={(e) => go(e, p)}>
                {label(p)}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="cta-btn" onClick={(e) => go(e, "contact")}>
              Contact Us
            </a>
          </li>
        </ul>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {menuOpen && <div style={{ position: "fixed", inset: 0, zIndex: 98 }} onClick={() => setMenuOpen(false)} aria-hidden />}
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        {pages.map((p) => (
          <a key={p} href={`#${p}`} className={activePage === p ? "active" : ""} tabIndex={menuOpen ? 0 : -1} onClick={(e) => go(e, p)}>
            {label(p)}
          </a>
        ))}
        <a href="#contact" className="mm-cta" tabIndex={menuOpen ? 0 : -1} onClick={(e) => go(e, "contact")}>
          Contact Us
        </a>
      </div>
    </>
  );
}
