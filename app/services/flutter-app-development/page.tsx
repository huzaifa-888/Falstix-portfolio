import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flutter App Development Company for US Businesses",
  description:
    "Falestix Technologies LLC builds Flutter apps for iOS and Android from one codebase — faster launch, lower cost. USA-registered studio, 30+ projects. Get a quote.",
  alternates: { canonical: "https://www.falestix.site/services/flutter-app-development" },
  openGraph: {
    title: "Flutter App Development Company for US Businesses | Falestix",
    description:
      "Falestix Technologies LLC builds Flutter apps for iOS and Android from one codebase — faster launch, lower cost. USA-registered studio, 30+ projects. Get a quote.",
    url: "https://www.falestix.site/services/flutter-app-development",
  },
};

const whatsapp =
  "https://wa.me/13155886160?text=Hello%20Falestix%2C%20I%20would%20like%20a%20quote%20for%20a%20Flutter%20app.";

const sections = [
  {
    h: "Why Flutter",
    body: [],
    list: [
      "One codebase, two stores: build once and launch on both iOS and Android.",
      "Faster time to market: one team and one codebase means less waiting.",
      "Lower total cost: you do not pay to build and maintain two separate apps.",
      "Beautiful UI: Flutter gives your app a polished, native look and feel.",
      "Backed by Google: Flutter is a mature, widely used framework for production apps.",
    ],
  },
  {
    h: "What we build",
    body: [],
    list: [
      "Customer apps for businesses, including booking, ordering, and loyalty features",
      "E-commerce and marketplace apps",
      "Companion apps for LMS and CRM systems",
      "Internal tools for your team",
      "MVP apps to test your idea with real users",
      "Firebase apps with login, database, and push notifications",
    ],
  },
  {
    h: "How we work",
    body: [
      "Our delivery team is based in Wah Cantt, Pakistan and works remotely with clients worldwide. Falestix Technologies LLC is USA-registered, and we keep communication clear and in writing.",
    ],
    list: [
      "1. Discovery: we define your core features and what belongs in version one.",
      "2. UI/UX design: you approve the design before development starts.",
      "3. Development: you receive test builds to try on your own phone.",
      "4. Testing: we test across real screen sizes and fix issues before launch.",
      "5. Launch and support: we help with store submission and stay available for updates.",
    ],
  },
];

const faqs = [
  {
    q: "Is Flutter good enough for a serious business app?",
    a: "Yes. Flutter is used for production apps and delivers native-quality results for most business apps.",
  },
  {
    q: "Can you add Firebase login and notifications?",
    a: "Yes. Firebase authentication, database, storage, and push notifications are common parts of the apps we build.",
  },
  {
    q: "Will you publish the app to the stores?",
    a: "We prepare the builds and guide you through submission. Your store accounts stay in your name, so you own your app.",
  },
  {
    q: "Can you take over or fix an existing Flutter app?",
    a: "Yes. We can review your existing app, fix problems, and continue development from where it left off.",
  },
  {
    q: "What do you need to give me a quote?",
    a: "A short description of your app, its main features, and any designs or examples you like. We then provide the scope, timeline, and price in writing.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flutter App Development",
  serviceType: "Flutter mobile app development",
  url: "https://www.falestix.site/services/flutter-app-development",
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

export default function FlutterAppDevelopmentPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "120px 24px 80px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.15, marginBottom: 20 }}>
        Flutter App Development — One App for iOS and Android
      </h1>
      <p style={p}>
        Building separate iOS and Android apps doubles your cost and slows down every update. With Flutter, you launch on both platforms from a single codebase, with a native look and feel. Falestix Technologies LLC is a USA-registered studio (Wyoming) with 30+ projects delivered across websites, mobile apps, and AI solutions. Reach customers in both app stores without hiring two teams.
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
        Pair your app with a fast website or smarter support. Explore our{" "}
        <a href="/services/nextjs-web-development" style={{ color: "#fff", textDecoration: "underline" }}>Next.js web development</a>{" "}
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
      <h2 style={h2}>Have an app idea?</h2>
      <p style={p}>Tell us about your app and get a clear, no-obligation quote.</p>
      <Cta />
    </main>
  );
}
