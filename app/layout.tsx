import type { Metadata, Viewport } from "next";
import { display, body, script } from "@/lib/fonts";
import { themeCss } from "@/theme.config";
import { LIVE, SITE_URL } from "@/lib/live";
import { HOME_TITLE, pageMeta } from "@/lib/meta";
import "./globals.css";
import "./show.css";
import "./camps.css";

// Defaults for every route. Public pages set their own (lib/meta.ts).
const { description, openGraph, twitter } = pageMeta("/");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: "%s | Love Burn" },
  description,
  openGraph,
  twitter,
  robots: LIVE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = {
  themeColor: "#070504",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: is motion welcome, and is this the first look at the
// home page this session (then the curtain is closed from the first frame).
const STAGE = `(function(){try{var h=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.setAttribute("data-motion","");if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("lb-curtain"))h.setAttribute("data-curtain","")}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script dangerouslySetInnerHTML={{ __html: STAGE }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
