import type { Metadata, Viewport } from "next";
import { display, body, script } from "@/lib/fonts";
import { themeCss } from "@/theme.config";
import { CONCEPT_LINE } from "@/lib/site";
import { LIVE, SITE_URL, OG } from "@/lib/live";
import "./globals.css";
import "./show.css";

const DESCRIPTION =
  "Love Burn is a weekend participatory arts event on Virginia Key, Miami. A mini city of creativity, community and self-expression. February 11 to 14, 2027.";

// Off: concept preview, never indexed (docs/BRIEF.md). On (SITE_LIVE=1): the real site.
export const metadata: Metadata = LIVE
  ? {
      metadataBase: new URL(SITE_URL),
      title: { default: "Love Burn 2027 | SHOWTIME! | February 11-14, Miami", template: "%s | Love Burn" },
      description: DESCRIPTION,
      openGraph: OG,
      twitter: { card: "summary_large_image", images: ["/og.jpg"] },
      robots: { index: true, follow: true },
    }
  : {
      title: { default: "Love Burn 2027 | Redesign concept", template: "%s | Love Burn redesign concept" },
      description: `${CONCEPT_LINE} ${DESCRIPTION}`,
      robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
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
