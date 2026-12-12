import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Chatbot & AI Agent Development for US Businesses",
  description:
    "Falestix Technologies LLC builds AI chatbots and agents for websites and WhatsApp — answer customers 24/7, capture leads, automate support. Get a free quote.",
  alternates: { canonical: "https://www.falestix.site/services/ai-chatbot-development" },
  openGraph: {
    title: "AI Chatbot & AI Agent Development for US Businesses | Falestix",
    description:
      "Falestix Technologies LLC builds AI chatbots and agents for websites and WhatsApp — answer customers 24/7, capture leads, automate support. Get a free quote.",
    url: "https://www.falestix.site/services/ai-chatbot-development",
  },
};

const whatsapp =
  "https://wa.me/13155886160?text=Hello%20Falestix%2C%20I%20would%20like%20a%20quote%20for%20an%20AI%20chatbot.";

const sections = [
  {
    h: "What an AI agent can do",
    body: [],
    list: [
      "Answer common questions about your services, published prices, hours, location, and policies",
      "Capture leads by collecting a name, phone number, and requirement and sending them to you",
      "Book appointments",
      "Reply in two languages",
      "Work on your website and on WhatsApp",
      "Escalate to a human when a conversation needs one",
    ],
  },
  {
    h: "What we build",
    body: [],
    list: [
      "Website chatbots trained on your business information",
      "WhatsApp chatbots for inquiries, orders, and support",
      "AI agents that handle multi-step tasks",
      "Automation for social media post creation and scheduling",
      "Integrations with your website, CRM, and other tools where APIs allow",
    ],
  },
  {
    h: "How we work",
    body: [
      "Our delivery team is based in Wah Cantt, Pakistan and works remotely with clients worldwide. Falestix Technologies LLC is USA-registered, and your chatbot only says information you have approved.",
    ],
    list: [
      "1. Discovery: we map the real questions your customers ask.",
      "2. Training content: we prepare accurate content, with no invented facts.",
      "3. Build and test: we build the chatbot and test it with you.",
      "4. Launch: we publish it and verify it works live.",
      "5. Improve: we refine answers based on real conversations.",
    ],
  },
];

const faqs = [
  {
    q: "Will the chatbot give wrong answers?",
    a: "It is trained on information you approve and tested before launch. If a question is outside its knowledge, it says so and passes the conversation to your team.",
  },
  {
    q: "Can it work on WhatsApp?",
    a: "Yes, subject to the rules WhatsApp sets for business messaging. We will explain what is possible for your use case.",
  },
  {
    q: "Do I need a new website?",
    a: "No. A chatbot can usually be added to your existing website.",
  },
  {
    q: "What are the running costs?",
    a: "Running costs depend on usage and the AI services involved. We explain them clearly before you commit to anything.",
  },
  {
    q: "How do we start?",
    a: "Share your business details and the questions customers ask most. We then provide a plan and quote in writing.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Chatbot and AI Agent Development",
  serviceType: "AI chatbot development",
  url: "https://www.falestix.site/services/ai-chatbot-development",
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

export default function AiChatbotDevelopmentPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "120px 24px 80px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.15, marginBottom: 20 }}>
        AI Chatbots and Agents That Answer Your Customers 24/7
      </h1>
      <p style={p}>
        Customers message at night, on weekends, and while your team is busy. If nobody replies, they often buy elsewhere. An AI chatbot trained on your business answers instantly and hands the conversation to a human when it matters. Falestix Technologies LLC is a USA-registered studio (Wyoming) with 30+ projects delivered across websites, mobile apps, and AI solutions. Get faster replies, captured leads, and less repetitive support work.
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
        Pair your chatbot with a fast website or a mobile app. Explore our{" "}
        <a href="/services/nextjs-web-development" style={{ color: "#fff", textDecoration: "underline" }}>Next.js web development</a>{" "}
        and{" "}
        <a href="/services/flutter-app-development" style={{ color: "#fff", textDecoration: "underline" }}>Flutter app development</a>{" "}
        services, plus UI/UX design, video editing, and digital marketing.
      </p>
      <h2 style={h2}>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3 style={{ fontSize: 20, margin: "26px 0 8px" }}>{f.q}</h3>
          <p style={p}>{f.a}</p>
        </div>
      ))}
      <h2 style={h2}>Want faster replies without hiring more staff?</h2>
      <p style={p}>Tell us about your business and get a clear, no-obligation quote.</p>
      <Cta />
    </main>
  );
}
