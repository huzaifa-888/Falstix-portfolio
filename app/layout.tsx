import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const head = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], display: "swap", variable: "--font-head" });
const body = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap", variable: "--font-body" });

export const metadata: Metadata = {
  title: "Falestix — Digital Studio",
  description: "Creative and technology-driven digital studio specializing in modern websites, mobile apps, and smart digital solutions.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b10",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body>
        <div className="site-bg" aria-hidden />
        {children}
      </body>
    </html>
  );
}
