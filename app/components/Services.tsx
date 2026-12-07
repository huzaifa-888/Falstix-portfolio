import { Bot, BrainCircuit, Check, Clapperboard, Globe, Layers, Megaphone, Monitor, Smartphone, type LucideIcon } from "lucide-react";

type Service = { title: string; icon: LucideIcon; desc: string; features: string[]; tech: string[] };

const services: Service[] = [
  { title: "Website Development", icon: Globe, desc: "Fast, modern and fully responsive websites built with React and Next.js. From landing pages to full web applications, with clean code and design tailored to your goals.", features: ["React & Next.js", "SEO-optimized structure", "REST API integration", "Page speed optimization"], tech: ["Next.js", "Tailwind", "Node.js"] },
  { title: "WordPress Websites", icon: Layers, desc: "From blogs to full e-commerce stores, we craft powerful WordPress sites with custom themes and plugins that are fast, secure and easy to manage.", features: ["Custom theme development", "WooCommerce stores", "Plugin development", "Maintenance & support"], tech: ["WordPress", "WooCommerce", "Elementor"] },
  { title: "LMS / CRM / AI Solutions", icon: BrainCircuit, desc: "Smart software for your business: LMS platforms for online courses, CRM systems to manage clients and leads, and AI-powered automation.", features: ["Learning management system", "CRM pipeline & lead tracking", "Custom admin dashboards", "Analytics & reporting"], tech: ["React", "Node.js", "OpenAI"] },
  { title: "App Development", icon: Smartphone, desc: "High-performance mobile apps for Android and iOS, from native apps to hybrid solutions built with React Native.", features: ["Native Android & iOS", "Hybrid apps (React Native)", "Firebase backend", "App Store publishing"], tech: ["React Native", "Swift", "Kotlin"] },
  { title: "Flutter Apps", icon: Smartphone, desc: "Beautiful cross-platform mobile apps with Flutter: one codebase that runs perfectly on both Android and iOS.", features: ["Android & iOS, one codebase", "Offline-first architecture", "Firebase & REST APIs", "Play Store & App Store ready"], tech: ["Flutter", "Dart", "Firebase"] },
  { title: "Desktop Applications", icon: Monitor, desc: "Powerful desktop applications for Windows and macOS using Electron and Python, from POS systems to business tools.", features: ["Windows & macOS apps", "POS & inventory systems", "Business automation tools", "Database integration"], tech: ["Electron", "Python", "SQLite"] },
  { title: "Video Editing", icon: Clapperboard, desc: "From YouTube vlogs to viral Shorts and Reels, we edit videos that capture attention and grow your audience.", features: ["YouTube & Shorts editing", "Podcast editing & visuals", "Motion graphics & intros", "Color grading & sound mix"], tech: ["Premiere Pro", "After Effects", "DaVinci"] },
  { title: "Digital Marketing & Ads", icon: Megaphone, desc: "Grow with targeted marketing on Facebook, Instagram and Google, designed to maximize your return on every dollar.", features: ["Meta & Google Ads", "SEO & content strategy", "Lead generation funnels", "Analytics & reporting"], tech: ["Meta Ads", "Google Ads", "SEO"] },
  { title: "AI Agents", icon: Bot, desc: "Autonomous AI agents that handle support, sales and research around the clock, connected to your tools and trained on your data.", features: ["Custom support agents", "Lead qualification", "Workflow automation", "Chat & voice assistants"], tech: ["OpenAI", "LangChain", "n8n"] },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="head" data-r>
          <span className="eyebrow">What we offer</span>
          <h2 className="h2">Everything your business needs <em>online</em></h2>
          <p className="lead">End-to-end digital solutions from websites and apps to AI automation, built by one team.</p>
        </div>
        <div className="grid-3">
          {services.map((s, i) => (
            <article key={s.title} className="card svc" data-r style={{ "--i": i % 3 } as React.CSSProperties}>
              <div className="svc-ico"><s.icon size={24} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.features.map((f) => (
                  <li key={f}><Check size={16} strokeWidth={3} />{f}</li>
                ))}
              </ul>
              <div className="chips">{s.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
