// The shape of every public page. One file per page in content/pages/.
// The org edits words here and never touches a component.
//
// Text fields marked Rich accept two inline marks:
//   [label](href)   a link. Paths starting with "/" stay on this site.
//   **words**       strong.
// Facts come from lib/facts.ts or from a URL listed in the page's `sources`.
// Anything research could not find uses an `unknown` block and has a row in
// docs/OPEN-QUESTIONS.md. Nothing is guessed.

import type { KeyDate } from "@/lib/facts";

export type Rich = string;
export type Chip = { label: string; kind: "open" | "closed" | "next" };
export type Cta = { label: string; href: string; kind?: "primary" | "solid" | "outline" };
export type PhotoName =
  | "fire-spinner"
  | "fire-performer"
  | "dome-fire-line"
  | "costume-neon"
  | "jellyfish"
  | "dragon-art-car"
  | "art-car-octopus"
  | "art-car-xuza"
  | "bike-share-rack";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  hint?: string;
};

export type Block =
  // Plain paragraphs, ours.
  | { t: "p"; text: Rich | Rich[] }
  // Their words, quoted exactly, with who said it and where.
  | { t: "theirs"; text: Rich | Rich[]; by: string; href?: string }
  | { t: "list"; items: Rich[] }
  // A numbered path.
  | { t: "steps"; items: { title: string; text: Rich }[] }
  // Label and value pairs: times, places, prices.
  | { t: "facts"; rows: { k: string; v: Rich; note?: Rich }[] }
  | { t: "table"; caption: string; head: string[]; rows: string[][] }
  // Cards with a status: ticket rounds, pass sizes.
  | { t: "cards"; items: { title: string; big?: string; small?: string; text?: Rich; chip?: Chip }[] }
  // Big link rows, each with its state today.
  | { t: "rows"; items: { label: string; line: Rich; href: string; chip?: Chip }[] }
  | { t: "faq"; items: { q: string; a: Rich | Rich[] }[] }
  | { t: "dates"; items: KeyDate[] }
  // A fact the org has not published. Shown as one neutral line.
  | { t: "unknown"; text: Rich }
  // A boxed note that must not be missed.
  | { t: "callout"; title: string; text: Rich | Rich[] }
  | { t: "cta"; items: Cta[]; note?: Rich }
  // Two columns: bring this, leave that.
  | { t: "yesno"; yesTitle: string; yes: Rich[]; noTitle: string; no: Rich[] }
  | { t: "photos"; items: { name: PhotoName; alt: string; credit?: string }[] }
  | { t: "contacts"; items: { who: string; email?: string; href?: string; label?: string; note?: Rich }[] }
  | { t: "numbers"; items: { value: string; label: string; source: string }[] }
  | { t: "ladder" }
  // A form in the concept. It validates and answers, and sends nothing.
  | { t: "form"; id: string; fields: Field[]; submit: string; done: Rich };

export type Section = {
  id: string;
  title: string;
  // Small stamp above the title, e.g. "01" or "Principle 4".
  kicker?: string;
  // Only used when the page grammar is "bands".
  band?: "paper" | "night" | "ember";
  // Poster sections set the title very large, one idea per screen.
  poster?: boolean;
  blocks: Block[];
};

export type PageDoc = {
  path: string;
  // One or two sentences under the title.
  lede: Rich;
  // The state of this page's job today, shown in the page head.
  chip?: Chip;
  // Up to four facts in the page head, as real text.
  headFacts?: { k: string; v: string }[];
  // "editorial": chapters on paper with a contents rail.
  // "bands": each section is its own full-width band.
  grammar: "editorial" | "bands";
  sections: Section[];
  // Every page names where its facts were read.
  sources: { label: string; url: string }[];
  // Where to go next. Two or three links.
  next?: { label: string; href: string }[];
};
