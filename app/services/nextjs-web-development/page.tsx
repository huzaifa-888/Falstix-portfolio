import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Web Development Company for US Businesses",
  description:
    "Falestix Technologies LLC is a USA-registered studio building fast, SEO-ready Next.js websites for growing businesses. 30+ projects delivered. Get a free quote.",
  alternates: { canonical: "https://www.falestix.site/services/nextjs-web-development" },
  openGraph: {
    title: "Next.js Web Development Company for US Businesses | Falestix",
    description:
      "Falestix Technologies LLC is a USA-registered studio building fast, SEO-ready Next.js websites for growing businesses. 30+ projects delivered. Get a free quote.",
    url: "https://www.falestix.site/services/nextjs-web-development",
  },
};

const whatsapp =
  "https://wa.me/13155886160?text=Hello%20Falestix%2C%20I%20would%20like%20a%20quote%20for%20a%20Next.js%20website.";

const sections = [
  {
    h: "Why businesses choose Next.js",
    body: [],
    list: [
      "Speed: pages are pre-rendered and load fast, which helps both visitors and search rankings.",
      "SEO-ready: server-side rendering, clean URLs, sitemaps, and metadata are built in from day one.",
      "Scalable: start with a marketing site and grow into a blog, e-commerce store, dashboard, or customer portal.",
      "Modern experience: React powers smooth, interactive features that work well on phones and desktops.",
    ],
  },
  {
    h: "What we build",
    body: [],
    list: [
      "Business and corporate websites",
      "Landing pages",
      "E-commerce storefronts, with WooCommerce where WordPress fits",
      "Web apps, dashboards, and LMS/CRM systems",
      "Blogs and content sections built for SEO",
      "Redesigns and speed improvements for existing websites",
    ],
  },
  {
    h: "How we work",
    body: [
      "Our delivery team is based in Wah Cantt, Pakistan and works remotely with clients worldwide. Falestix Technologies LLC is USA-registered, and we keep communication clear and in writing.",
    ],
    list: [
      "1. Discovery call: we learn about your goals, pages, and features.",
      "2. Design: you approve the look before development starts.",
      "3. Development: clean Next.js and React code, mobile-first, with SEO basics included.",
      "4. Review: you check the site on a preview link and request changes.",
      "5. Launch and support: we publish the site and stay available for updates.",
    ],
  },
];

const faqs = [
  {
    q: "How long does a Next.js website take?",
    a: "It depends on the size of the site and the features you need. We agree the scope and timeline in writing before starting, so you know what to expect.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can rebuild your current site while keeping your content, improving speed, design, and SEO along the way.",
  },
  {
    q: "Will my site rank on Google?",
    a: "No honest developer can guarantee rankings. We build the technical foundation search engines need and can support you with content and marketing.",
  },
  {
    q: "Do you work with US clients remotely?",
    a: "Yes. Falestix Technologies LLC is registered in Wyoming, USA, and our remote team provides regular written updates throughout your project.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your goals, any branding and content you already have, and examples of websites you like. We will guide you through the rest.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Next.js Web Development",
  serviceType: "Next.js web development",
  url: "https://www.falestix.site/services/nextjs-web-development",
  provider: {
    "@type": "Organization",
    name: "Falestix Technologies LLC",
    url: "https://www.falestix.site",
    email: "info@falestix.site",
  },
  areaServed: ["US", "Worldwide"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const p = { color: "#c7cbd1", lineHeight: 1.8, fontSize: 17 } as const;
const h2 = { fontSize: 28, margin: "40px 0 14px", lineHeight: 1.25 } as const;

function Cta() {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", margin: "28px 0" }}>
      <a href={whatsapp} target="_blank" rel="noreferrer" style={{ background: "#16a34a", color: "#fff", padding: "13px 24px", borderRadius: 999, fontWeight: 700, textDecoration: "none" }}>
        Chat on WhatsApp
      </a>
      <a href="mailto:info@falestix.site" style={{ border: "1px solid #555", color: "#fff", padding: "13px 24px", borderRadius: 999, fontWeight: 700, textDecoration: "none" }}>
        Email info@falestix.site
      </a>
    </div>
  );
}

export default function NextjsWebDevelopmentPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "120px 24px 80px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.15, marginBottom: 20 }}>
        Next.js Web Development for Growing US Businesses
      </h1>
      <p style={p}>
        Your website is often the first thing a customer checks. If it loads slowly, looks dated, or is hard to update, visitors leave before they ever contact you. Falestix Technologies LLC is a USA-registered studio (Wyoming) that builds fast, modern websites with Next.js and React. We have delivered 30+ projects across websites, mobile apps, and AI solutions, and we work with businesses that want a site that is quick to load, easy to find on Google, and simple to grow.
      </p>
      <Cta />
      {sections.map((s) => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.body.map((t) => (
            <p key={t} style={p}>{t}</p>
          ))}
          <ul style={{ ...p, paddingLeft: 22 }}>
            {s.list.map((t) => (
              <li key={t} style={{ marginBottom: 10 }}>{t}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2 style={h2}>Also from Falestix</h2>
      <p style={p}>
        Need more than a website? Explore our{" "}
        <a href="/services/flutter-app-development" style={{ color: "#fff", textDecoration: "underline" }}>Flutter app development</a>{" "}
        and{" "}
        <a href="/services/ai-chatbot-development" style={{ color: "#fff", textDecoration: "underline" }}>AI chatbot development</a>{" "}
        services, plus UI/UX design, video editing, and digital marketing.
      </p>
      <h2 style={h2}>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3 style={{ fontSize: 20, margin: "26px 0 8px" }}>{f.q}</h3>
          <p style={p}>{f.a}</p>
        </div>
      ))}
      <h2 style={h2}>Ready to build a faster website?</h2>
      <p style={p}>Tell us about your project and get a clear, no-obligation quote.</p>
      <Cta />
    </main>
  );
}
