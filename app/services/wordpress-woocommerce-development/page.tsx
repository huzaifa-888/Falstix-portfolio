import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WordPress & WooCommerce Development for US Businesses",
  description:
    "Falestix Technologies LLC builds fast, secure WordPress websites and WooCommerce stores for US businesses — custom themes, plugins, payments and support. Get a free quote.",
  alternates: { canonical: "https://www.falestix.site/services/wordpress-woocommerce-development" },
  openGraph: {
    title: "WordPress & WooCommerce Development for US Businesses | Falestix",
    description:
      "Falestix Technologies LLC builds fast, secure WordPress websites and WooCommerce stores for US businesses — custom themes, plugins, payments and support. Get a free quote.",
    url: "https://www.falestix.site/services/wordpress-woocommerce-development",
  },
};

const whatsapp =
  "https://wa.me/13155886160?text=Hello%20Falestix%2C%20I%20would%20like%20a%20quote%20for%20a%20WordPress%20website.";

const sections = [
  {
    h: "Why WordPress and WooCommerce",
    body: [],
    list: [
      "Easy to manage yourself: update pages, prices, and products from a clean admin, without waiting on a developer for every small change.",
      "Built to sell: WooCommerce gives you products, cart, checkout, coupons, and order emails out of the box, set up around how your business sells.",
      "Payments ready: we connect major payment gateways for US customers and test the full checkout before launch.",
      "SEO-friendly: clean URLs, metadata, sitemaps, and a structure search engines can read, so customers can actually find you on Google.",
      "Grows with you: add booking, memberships, extra languages, and new features as your business needs them, without rebuilding the site.",
    ],
  },
  {
    h: "What we build",
    body: [],
    list: [
      "Business WordPress websites with custom themes designed around your brand, not a generic template.",
      "WooCommerce stores with product, shipping, and tax setup, ready to take real orders.",
      "Custom plugins and integrations for the tools and workflows your business already uses.",
      "Speed, security, and maintenance, so your site stays fast, protected, and up to date.",
      "Redesigns and migrations that keep your existing content and search visibility while giving you a better site.",
    ],
  },
  {
    h: "How we work",
    body: [
      "Our delivery team is based in Wah Cantt, Pakistan and works remotely with clients worldwide. Falestix Technologies LLC is USA-registered, and we keep communication clear and in writing.",
    ],
    list: [
      "1. Discovery: we learn about your goals, pages, products, and features.",
      "2. Design: you approve the look before development starts.",
      "3. Development: we build the site or store and add your content, mobile-first, with SEO basics included.",
      "4. Review: you check the site on a preview link and request changes.",
      "5. Launch and support: we publish the site and stay available for updates and help.",
    ],
  },
];

const faqs = [
  {
    q: "Can I update the website myself?",
    a: "Yes. We set up a clean, simple admin and give you guidance, so you can change text, prices, and products yourself without needing a developer for every small update.",
  },
  {
    q: "Can WooCommerce take payments from US customers?",
    a: "Yes. We connect major payment gateways used by US businesses and test the full checkout, including order emails, before your store goes live.",
  },
  {
    q: "Can you fix or speed up my existing WordPress site?",
    a: "Yes. We review your current site, fix what is slowing it down or breaking, and can redesign it without losing your existing content or search visibility.",
  },
  {
    q: "Should I choose WordPress or Next.js?",
    a: "WordPress is a great fit when you want to edit content yourself and sell with WooCommerce. Next.js suits custom web apps and maximum performance. We will explain the trade-offs honestly and recommend what fits your goals, not what is easiest for us.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Your goals, any existing branding, and examples of sites you like are enough to start. We then agree the scope, timeline, and price in writing before development begins.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "WordPress & WooCommerce Development",
  serviceType: "WordPress and WooCommerce development",
  url: "https://www.falestix.site/services/wordpress-woocommerce-development",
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

export default function WordPressWooCommerceDevelopmentPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "120px 24px 80px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.15, marginBottom: 20 }}>
        WordPress Websites and WooCommerce Stores That Are Easy to Run
      </h1>
      <p style={p}>
        You should not need a developer every time you change a price or add a product. Falestix Technologies LLC is a USA-registered studio (Wyoming) with 30+ projects delivered across websites, mobile apps, and AI solutions. We build fast, secure WordPress websites and WooCommerce stores that you can manage yourself — and that customers can actually find on Google.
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
        Need something beyond WordPress? Explore our{" "}
        <a href="/services/nextjs-web-development" style={{ color: "#fff", textDecoration: "underline" }}>Next.js web development</a>{", "}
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
      <h2 style={h2}>Ready for a website you can manage yourself?</h2>
      <p style={p}>Tell us about your project and get a clear, no-obligation quote.</p>
      <Cta />
    </main>
  );
}
