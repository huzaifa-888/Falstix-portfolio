import  WhatsAppButton  from  "./components/WhatsAppButton";
import  Script  from  "next/script";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Two modern fonts only: Bricolage Grotesque (headings) + Plus Jakarta Sans (text).
const head = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap", variable: "--font-head" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.falestix.site"),
  title: {
    default: "Falestix — Websites, Apps & AI for growing businesses",
    template: "%s | Falestix",
  },
  description:
    "Falestix Technologies LLC is a USA-registered studio building fast websites, mobile apps, video content, marketing and AI agents for growing businesses.",
  alternates: { canonical: "/" },
  icons:{icon:"/logo.png",shortcut:"/logo.png",apple:"/logo.png"},
  openGraph: {
    type: "website",
    siteName: "Falestix",
    url: "https://www.falestix.site",
    title: "Falestix — Websites, Apps & AI for growing businesses",
    description:
      "Websites, mobile apps, video, marketing and AI agents — built by a USA-registered LLC with 30+ projects delivered.",
    images: [{ url: "/logo.png" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14111a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <noscript><style>{`[data-r]{opacity:1!important;transform:none!important}`}</style></noscript>
        <div className="loader" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={720} height={189} />
          <span className="loader-bar" />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Falestix Technologies LLC",
              url: "https://www.falestix.site",
              logo: "https://www.falestix.site/logo.png",
              email: "info@falestix.site",
              address: {
                "@type": "PostalAddress",
                streetAddress: "30 N Gould St, Ste R",
                addressLocality: "Sheridan",
                addressRegion: "WY",
                postalCode: "82801",
                addressCountry: "US",
              },
            }),
          }}
        />
        {children}
        <WhatsAppButton  />
        <Script  src="https://www.googletagmanager.com/gtag/js?id=G-HQ0ZGCGHCR"  strategy="afterInteractive"  />
        <Script  id="google-analytics"  strategy="afterInteractive">{`window.dataLayer  =  window.dataLayer  ||  [];  function  gtag(){dataLayer.push(arguments);}  gtag('js',  new  Date());  gtag('config',  'G-HQ0ZGCGHCR');`}</Script>
      </body>
    </html>
  );
}
