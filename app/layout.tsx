import type { Metadata, Viewport } from "next";
import { display, body, stamp } from "@/lib/fonts";
import { themeCss } from "@/theme.config";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { CONCEPT_LINE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Love Burn 2027 | Redesign concept", template: "%s | Love Burn redesign concept" },
  description: `${CONCEPT_LINE} Love Burn is a weekend participatory arts event on Virginia Key, Miami. February 11 to 14, 2027.`,
  // Concept preview only. Never indexed. See docs/BRIEF.md.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = {
  themeColor: "#070F26",
  width: "device-width",
  initialScale: 1,
};

// Applies the saved theme before first paint, so there is no flash.
const themeBoot = `try{var m=document.cookie.match(/(?:^|; )lb_theme=(light|dark|system)/);if(m)document.documentElement.dataset.theme=m[1]}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${body.variable} ${stamp.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteNav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
