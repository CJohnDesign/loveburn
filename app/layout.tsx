import type { Metadata, Viewport } from "next";
import { display, body, script } from "@/lib/fonts";
import { themeCss } from "@/theme.config";
import { CONCEPT_LINE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Love Burn 2027 | Redesign concept", template: "%s | Love Burn redesign concept" },
  description: `${CONCEPT_LINE} Love Burn is a weekend participatory arts event on Virginia Key, Miami. February 11 to 14, 2027.`,
  // Concept preview only. Never indexed. See docs/BRIEF.md.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = {
  themeColor: "#070504",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
