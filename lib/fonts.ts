import { Bricolage_Grotesque, Instrument_Sans, DM_Mono } from "next/font/google";

// Three faces, fixed jobs. next/font downloads them at build time and serves
// them from this site, so there is no request to Google at run time.

// Display: every heading. Set condensed and heavy, like a show poster.
export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
  variable: "--font-display",
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});

// Body: everything a person reads or acts on.
export const body = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});

// Stamp: small labels and wayfinding only. Never a date, price or rule.
export const stamp = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-stamp",
  preload: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});
