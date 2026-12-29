import { Rye, Lobster, Montserrat } from "next/font/google";

// Three faces, fixed jobs. next/font downloads them at build time and serves
// them from this site, so there is no request to Google at run time.
// Rye and Lobster are already Love Burn's own: their current site sets its
// big words in Rye and its script lines in Lobster (docs/research/current-site.md).

// Display: the big words. A Western show-bill face, the family of their
// "LOVE BURN 2027" wordmark and the SHOWTIME! poster lettering.
export const display = Rye({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
  fallback: ["Rockwell", "Georgia", "serif"],
});

// Script: one short accent line per band, like "Art. Wonder. Beach Magic."
export const script = Lobster({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-script",
  preload: false,
  fallback: ["Brush Script MT", "cursive"],
});

// Body: Montserrat, a face Love Burn already uses (Chris, 2026-12-07).
// Everything a person reads or acts on, and the spaced caps under the big words.
export const body = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
