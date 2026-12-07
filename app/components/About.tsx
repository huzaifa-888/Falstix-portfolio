import { Check, Globe, Mail, MapPin } from "lucide-react";

const what = ["Web development (static & dynamic)", "Mobile app development (Android & iOS)", "Custom software solutions", "E-commerce platforms", "AI chatbots & smart tools", "UI/UX design services"];

export default function About() {
  return (
    <section id="about" className="section tint">
      <div className="container">
        <div className="head" data-r>
          <span className="eyebrow">Who we are</span>
          <h2 className="h2">About <em>Falestix</em></h2>
          <p className="lead">Falestix Technologies LLC, a USA-registered technology company building modern digital solutions.</p>
        </div>
        <div className="about">
          <div className="about-text" data-r>
            <h3>Who we are</h3>
            <p>Falestix is a USA-registered, creative and technology-driven company specializing in building modern websites, mobile apps and smart digital solutions. Our mission is to provide reliable and innovative IT services that help businesses grow and reach their full potential.</p>
            <h3>Our vision</h3>
            <p>At Falestix, we envision a world where businesses of all sizes can access smart technology solutions. We aim to empower brands by blending creativity with innovation and delivering quality at every step.</p>
          </div>
          <div>
            <div className="card about-card" data-r style={{ "--i": 1 } as React.CSSProperties}>
              <h4>What we do</h4>
              <ul className="ticks">
                {what.map((w) => (
                  <li key={w}><span className="t"><Check size={13} strokeWidth={3} /></span>{w}</li>
                ))}
              </ul>
            </div>
            <div className="card about-card" data-r style={{ "--i": 2 } as React.CSSProperties}>
              <h4>Contact info</h4>
              <div className="info-row"><Mail size={18} />info@falestix.site</div>
              <div className="info-row"><MapPin size={18} />Falestix Technologies LLC, 30 N Gould St, Ste R, Sheridan, WY 82801, USA</div>
              <div className="info-row"><Globe size={18} />www.falestix.site</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
