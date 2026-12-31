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
import type images from "@/lib/images.json";

export type Rich = string;
export type Chip = { label: string; kind: "open" | "closed" | "next" };
export type Cta = { label: string; href: string; kind?: "primary" | "solid" | "outline" };
// Every web-size image cut by scripts/images.mjs (their photos, posters, theme art and maps).
export type PhotoName = keyof typeof images;
export type Img = { name: PhotoName; alt: string };

// One act of the survival guide show. `file` names both public/videos/guide/<file>.mp4
// and its poster, <file>.webp (vertical, 9 by 16). Order in the list is the order shown.
export type Act = { file: string; title: string; seconds: number; takeaway: string; more?: { label: string; href: string } };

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
  | { t: "cards"; items: { title: string; big?: string; small?: string; lines?: { k: string; v: string }[]; text?: Rich; chip?: Chip }[] }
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
  // A third-party frame shown in the page, the same public view their site embeds
  // (Airtable directory, Google map). Loads only when scrolled to. `open` is the link out.
  | { t: "embed"; title: string; src: string; open: string; height?: number }
  // YouTube videos by id, each loaded only when scrolled to.
  | { t: "videos"; items: { id: string; title: string; list?: string }[] }
  // A series of short videos that plays through as one show.
  | { t: "show"; acts: Act[] }
  // A form in the concept. It validates and answers, and sends nothing.
  // A row of crew portraits that leads to /crew.
  | { t: "crew" }
  | { t: "form"; id: string; fields: Field[]; submit: string; done: Rich };

export type Section = {
  id: string;
  title: string;
  // A short script line above the title, e.g. "Principle 4".
  kicker?: string;
  // A photo beside the section. Only open sections show it.
  image?: Img;
  // Folded sections sit behind their title in the "details" list at the end.
  // Default: the first section is open (the first two on "bands" pages, and
  // every poster section); the rest are folded. Set this to override.
  fold?: boolean;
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
  // The photo behind the page title. Falls back to one per nav group.
  hero?: Img;
  // Their art, posters, maps or photos shown whole (never cropped), in one band
  // after the open sections. Each item says what it is and who made it.
  // "wide" items take the full row. "full" links to the largest size (maps).
  gallery?: { title: string; kicker?: string; items: { name: PhotoName; alt: string; caption: string; wide?: boolean; full?: boolean }[] };
  // The one action in the page head.
  cta?: Cta;
  // A list from Airtable, straight under the head: camps, art, crew or the lineup.
  wall?: { of: "camps" | "art" | "crew" | "events"; title: string; line?: Rich };
  // Up to four facts under the head, as real text.
  headFacts?: { k: string; v: string; note?: string }[];
  // Up to five large short lines under the head. The page in a glance.
  essentials?: string[];
  // "editorial": one open section, the rest folded.
  // "bands": the first two sections open as bands, the rest folded.
  grammar: "editorial" | "bands";
  sections: Section[];
  // Every page names where its facts were read.
  sources: { label: string; url: string }[];
  // Where to go next. Two or three links.
  next?: { label: string; href: string }[];
};
