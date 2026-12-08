import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const HANDBOOK = "https://drive.google.com/file/d/1P3_-HH-SxEIuaMP_w3bfo0CDAnOjk4Kw/view?usp=sharing";

// Volunteer handbook. The LB27 handbook is a PDF on Love Burn's Drive. This page
// opens it and carries a few of its own lines.
export const page: PageDoc = {
  path: "/volunteer/handbook",
  lede: "Read it and volunteer. The LB27 Volunteer Handbook is a 12 page PDF, updated 11/16/2026.",
  cta: { label: "Open the handbook", href: HANDBOOK },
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
          text: [
            "Welcome, glorious sand-covered creature of commitment!",
            "Without you, Love Burn is just 7,000 people in a sandpit waiting for direction.",
          ],
          by: "LB27 Volunteer Handbook",
          href: HANDBOOK,
        },
        {
          t: "cta",
          items: [
            { label: "Open the handbook PDF", href: HANDBOOK, kind: "solid" },
            { label: "Pick your shifts", href: "/volunteer", kind: "outline" },
          ],
          note: "The handbook covers roles, perks, conduct, the departments, radio protocol and the sound policy.",
        },
      ],
    },
    {
      id: "basics",
      title: "Perks",
      blocks: [
        { t: "ladder" },
        { t: "p", text: "The discounted and free tickets are for next year. Rule one: be sober." },
      ],
    },
    {
      id: "departments",
      title: "The department directory",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Accessibility", v: "Mobility Check-in Station, shuttle flags and accessible camping." },
            { k: "DTF", v: "The Digital Tech Team.", note: "“NOC, WiFi and Mesh networks, and Discord.”" },
            { k: "ESD", v: "Medical. Two medical stations." },
            { k: "Fire Perimeter", v: "The Effigy and the Temple burns." },
            { k: "Kidsville", v: "Daily kids activities." },
            { k: "LNT", v: "Leave no trace.", note: "“Take nothing but memories. Leave nothing but gratitude. MOOP maps will be posted post-event.”" },
            { k: "Open Camping Maestro", v: "For people camping without a theme camp." },
          ],
        },
        {
          t: "list",
          items: [
            "Also in the directory: Art (HeARTery), Boneyard, Commissary, Consent, DMV, DPW, FAPS, FAST, Greeters, Ice, Operations, Parking Navigation and Towing, Placement Concierge, Placement and Gate, Power, PROBE Explorers, Production (HOT and PA), Quartermaster, Rangers, Sanctuary, Shuttles, Ticketing, Volunteer Headquarters.",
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
          href: HANDBOOK,
        },
        { t: "p", text: "The full set is on [Principles](/principles)." },
      ],
    },
    {
      id: "sound",
      title: "Sound policy",
      blocks: [
        { t: "p", text: "As printed in the handbook, where the policy is labeled 2026:" },
        {
          t: "facts",
          rows: [
            { k: "Quiet hours", v: "3 AM to 10 AM" },
            { k: "Mid-size camps", v: "About 50 dB at 25 feet" },
            { k: "Warnings", v: "Two warnings, then unplugged" },
          ],
        },
      ],
    },
    {
      id: "help",
      title: "Questions",
      blocks: [{ t: "contacts", items: [{ who: "Volunteer team", email: "volunteers@theloveburn.com" }] }],
    },
  ],
  sources: [
    { label: "LB27 Volunteer Handbook (PDF)", url: SOURCES.handbook },
    { label: "Volunteer sign up", url: SOURCES.signup },
  ],
  next: [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Consent and conduct", href: "/consent" },
  ],
};
