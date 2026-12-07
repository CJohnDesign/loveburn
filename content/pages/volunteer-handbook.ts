import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Volunteer handbook. Only what the research quotes from the LB27 handbook,
// plus the link to the official PDF.
export const page: PageDoc = {
  path: "/volunteer/handbook",
  lede: "The short version of the LB27 Volunteer Handbook. The full handbook is a 12 page PDF on Love Burn's Drive, updated November 16, 2026.",
  headFacts: [
    { k: "Rule one", v: "Be sober" },
    { k: "The ask", v: "1 shift, 4 hours" },
    { k: "Handbook", v: "12 pages, PDF" },
  ],
  hero: { name: "build-domes", alt: "A telehandler parked on the sand beside geodesic domes going up in daylight." },
  grammar: "editorial",
  sections: [
    {
      id: "welcome",
      title: "Welcome, volunteer",
      image: { name: "excavator-lights", alt: "An excavator wrapped in string lights at night." },
      blocks: [
        {
          t: "theirs",
          text: "Welcome, glorious sand-covered creature of commitment!",
          by: "LB27 Volunteer Handbook",
          href: SOURCES.handbook,
        },
        {
          t: "p",
          text: "The handbook covers roles, perks, conduct, the departments, radio protocol and the sound policy. This page carries the parts we could read and quote. For anything else, open the PDF.",
        },
        {
          t: "cta",
          items: [{ label: "Open the handbook PDF", href: SOURCES.handbook, kind: "solid" }],
          note: "This opens a PDF on Love Burn's Google Drive.",
        },
      ],
    },
    {
      id: "basics",
      title: "The basics",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Rule one", v: "Be sober." },
            { k: "Ticket", v: "Have your ticket in hand before you pick shifts." },
            { k: "Shift length", v: "One shift is 4 hours." },
            { k: "Where to sign up", v: "[Volunteer](/volunteer) has the three steps." },
          ],
        },
        { t: "ladder" },
        { t: "p", text: "The discounted and free tickets are for the following year." },
      ],
    },
    {
      id: "departments",
      title: "The department directory",
      blocks: [
        {
          t: "p",
          text: "The handbook's directory names these teams. Where it describes one, the note is here.",
        },
        {
          t: "facts",
          rows: [
            { k: "Accessibility", v: "Runs a Mobility Check-in Station, shuttle flags and accessible camping." },
            { k: "Art (HeARTery)", v: "The art team.", note: "Their sign up page lists art tours at 2 PM and 4 PM on Friday and Saturday." },
            { k: "DTF", v: "The Digital Tech Team.", note: "“NOC, WiFi and Mesh networks, and Discord.”" },
            { k: "ESD", v: "Medical. Two medical stations." },
            { k: "Fire Perimeter", v: "Holds the perimeter when the Effigy and the Temple burn." },
            { k: "Kidsville", v: "Daily kids activities." },
            { k: "LNT", v: "Leave no trace.", note: "“Take nothing but memories. Leave nothing but gratitude. MOOP maps will be posted post-event.”" },
            { k: "Open Camping Maestro", v: "Looks after people camping without a theme camp." },
            { k: "Quartermaster", v: "Hosts the lost and found box, per the survival guide." },
          ],
        },
        {
          t: "list",
          items: [
            "Also in the directory: Boneyard, Commissary, Consent, DMV, DPW, FAPS, FAST, Greeters, Ice, Operations, Parking Navigation and Towing, Placement Concierge, Placement and Gate, Power, PROBE Explorers, Production (HOT and PA), Rangers, Sanctuary, Shuttles, Ticketing, Volunteer Headquarters.",
          ],
        },
      ],
    },
    {
      id: "principles",
      title: "The principles, in house voice",
      blocks: [
        {
          t: "theirs",
          text: "We welcome and respect strangers. No matter how weird they are.",
          by: "LB27 Volunteer Handbook, on Radical Inclusion",
          href: SOURCES.handbook,
        },
        { t: "p", text: "The handbook rewrites each principle this way. The full set is on [Principles](/principles)." },
      ],
    },
    {
      id: "sound",
      title: "Sound policy",
      blocks: [
        {
          t: "p",
          text: "The 2027 handbook carries a sound policy that is labeled 2026. As printed:",
        },
        {
          t: "facts",
          rows: [
            { k: "Quiet hours", v: "3 AM to 10 AM" },
            { k: "Mid-size camps", v: "About 50 dB at 25 feet" },
            { k: "Warnings", v: "Two warnings, then unplugged" },
          ],
        },
        {
          t: "unknown",
          text: "Love Burn has not confirmed that the 2026 sound policy carries over to 2027 unchanged. See [Sound](/sound).",
        },
      ],
    },
    {
      id: "rest",
      title: "What is only in the PDF",
      blocks: [
        {
          t: "unknown",
          text: "Radio protocol, the conduct section and each department's full write-up are in the PDF and are not copied here. The concept would set the whole handbook as searchable web pages once the org shares the text.",
        },
        {
          t: "contacts",
          items: [{ who: "Volunteer team", email: "volunteers@theloveburn.com" }],
        },
      ],
    },
  ],
  sources: [
    { label: "LB27 Volunteer Handbook (PDF)", url: SOURCES.handbook },
    { label: "Research notes, with the handbook quotes", url: SOURCES.research },
    { label: "Volunteer sign up", url: SOURCES.signup },
    { label: "Survival guide", url: SOURCES.survival },
  ],
  next: [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Consent and conduct", href: "/consent" },
  ],
};
