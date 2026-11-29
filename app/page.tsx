"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Team from "./components/Team";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar activePage="home" onNavigate={() => {}} />
      <main>
        <Hero onNavigate={() => {}} />
        <Services />
        <Projects />
        <Team />
        <About />
        <Contact />
      </main>
      <Footer />

    </>
  );
}


