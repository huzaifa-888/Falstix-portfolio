import  WhatsAppButton  from  "./components/WhatsAppButton";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Two modern fonts only: Bricolage Grotesque (headings) + Plus Jakarta Sans (text).
const head = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap", variable: "--font-head" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-body" });

export const metadata: Metadata = {
  title: "Falestix — Websites, Apps & AI for growing businesses",
  description: "Falestix is a digital studio building fast websites, mobile apps, video content, marketing and AI agents.",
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
        {children}
        <WhatsAppButton  />
      </body>
    </html>
  );
}
