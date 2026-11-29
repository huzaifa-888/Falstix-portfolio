"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
// baqi imports (Hero, Services, etc.) jaise pehle the

const sections = ["home", "services", "team", "projects", "about", "contact"];

export default function Page() {
  const [activePage, setActivePage] = useState("home");

  const handleNavigate = (page: string) => {
    setActivePage(page);
    document.getElementById(page)?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll karte waqt active link update ho
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActivePage(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main>
        <Hero />
        <Services />
        {/* baqi components jaise pehle the */}
      </main>
    </>
  );
}