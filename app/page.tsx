import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Team from "./components/Team";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import Chatbot from "./components/Chatbot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <section id="falgrid" className="section dark">
          <div className="container">
            <div className="head" data-r>
              <span className="eyebrow">Our platform</span>
              <h2 className="h2">Falgrid — One Platform. Every Search. Smarter Growth.</h2>
              <p className="lead">Falgrid by Falestix Technologies LLC is our all-in-one AI-powered Search Optimization Platform for SEO, AEO, GEO and Local SEO.</p>
              <p style={{ marginTop: 28 }}>
                <a className="btn btn-primary" href="https://app.falestix.site" target="_blank" rel="noopener noreferrer">Open Falgrid</a>
              </p>
            </div>
          </div>
        </section>
        <Team />
        <About />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <Reveal />
    </>
  );
}
