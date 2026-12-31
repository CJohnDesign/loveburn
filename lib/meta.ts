import type { Metadata } from "next";
import share from "@/lib/share.json";
import { findPage } from "@/lib/site";

type Share = { description: string; line?: string };

export const HOME_TITLE = "Love Burn 2027 | SHOWTIME! | February 11-14, Miami";

// Search and share tags for one public page. Descriptions live in
// lib/share.json. Each page has its own share image in public/og, built from
// the same file by scripts/og.mjs. Home keeps og.jpg, the 2027 poster.
export function pageMeta(path: string): Metadata {
  const page = findPage(path);
  const s = (share as Record<string, Share>)[path];
  if (!page || !s) return { title: "Not found" };
  const home = path === "/";
  const title = home ? HOME_TITLE : `${page.title} | Love Burn`;
  const image = {
    url: home ? "/og.jpg" : `/og/${path.slice(1).replaceAll("/", "-")}.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: home ? "Love Burn 2027: SHOWTIME! February 11-14, Miami, Florida." : `${page.title}. ${s.line} Love Burn, February 11-14, 2027, Miami.`,
  };
  return {
    title: { absolute: title },
    description: s.description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Love Burn", locale: "en_US", url: path, title, description: s.description, images: [image] },
    twitter: { card: "summary_large_image", title, description: s.description, images: [image] },
  };
}
