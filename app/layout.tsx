import type { Metadata, Viewport } from "next";
import { display, body, script } from "@/lib/fonts";
import { themeCss } from "@/theme.config";
import { CONCEPT_LINE } from "@/lib/site";
import { LIVE, SITE_URL } from "@/lib/live";
import "./globals.css";

const DESCRIPTION =
  "Love Burn is a weekend participatory arts event on Virginia Key, Miami. A mini city of creativity, community and self-expression. February 11 to 14, 2027.";

// Off: concept preview, never indexed (docs/BRIEF.md). On (SITE_LIVE=1): the real site.
export const metadata: Metadata = LIVE
  ? {
      metadataBase: new URL(SITE_URL),
      title: { default: "Love Burn 2027 | SHOWTIME! | February 11-14, Miami", template: "%s | Love Burn" },
      description: DESCRIPTION,
      openGraph: {
        type: "website",
        siteName: "Love Burn",
        locale: "en_US",
        images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Love Burn 2027: SHOWTIME! February 11-14, Miami, Florida." }],
      },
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
