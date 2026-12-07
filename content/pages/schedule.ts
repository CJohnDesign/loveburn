import type { PageDoc } from "@/lib/content";
import { SOURCES, keyDates, type KeyDate } from "@/lib/facts";

// Dates and schedule. Grammar: editorial. One timeline, next deadline first
// (the dates block marks it). Only 2027 facts are stated as 2027. The 2023
// celebration times are shown once, labeled as 2023.
const extra: KeyDate[] = [
  {
    when: "Wed, Feb 10",
    iso: "2027-02-10",
    what: "Build day. Only builders listed by their theme camp or art project may arrive.",
    source: SOURCES.ticketQuestions,
  },
  {
    when: "Fri and Sat, 2 PM and 4 PM",
    iso: "2027-02-12",
    what: "Art tours with HeARTery, the art team.",
    source: SOURCES.signup,
  },
];

const timeline = [...keyDates, ...extra].sort((a, b) => a.iso.localeCompare(b.iso));

export const page: PageDoc = {
  path: "/schedule",
  lede: "Thursday to Sunday, February 11 to 14, 2027. Gates open Thursday at 10 AM and everyone is off site by Monday at 5 PM.",
  headFacts: [
    { k: "Gates open", v: "Thu, Feb 11, 10 AM ET" },
    { k: "Event", v: "Feb 11-14, 2027" },
    { k: "Off site by", v: "Mon, Feb 15, 5 PM ET" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "timeline",
      title: "Every date we know",
      blocks: [
        { t: "dates", items: timeline },
        {
          t: "p",
          text: "Two rounds have already closed: art proposals (final deadline September 15, 2026) and theme camp registration (September 30, 2026).",
        },
        {
          t: "unknown",
          text: "The ticket questions page says parking goes up on Wednesday, January 6 at 1 PM Eastern. The ticket store says January 1. Buy before January 1 to be safe.",
        },
        {
          t: "unknown",
          text: "Tickets can be transferred “up to 7 days before the event”. Love Burn gives no calendar date, so none is listed here.",
        },
      ],
    },
    {
      id: "arrive",
      title: "Arriving",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "General entry", v: "Begins Thursday, February 11 at 10 AM Eastern." },
            {
              k: "Early arrival",
              v: "Must be approved ahead of time.",
              note: "Builders listed on a theme camp or art application may arrive Wednesday, February 10 without a Work Access Pass. Builders only.",
            },
            { k: "Bring", v: "Ticket, legal photo ID, signed waiver.", note: "See [Tickets](/tickets) and [Getting there](/getting-there)." },
          ],
        },
        {
          t: "unknown",
          text: "Gate hours after Thursday morning are not out for 2027. In past years the gate closed during the evening celebrations and for late arrivals, so do not plan to turn up at night.",
        },
      ],
    },
    {
      id: "burns",
      title: "Burn nights",
      blocks: [
        {
          t: "p",
          text: "Love Burn has an Effigy and a Temple. Both burn, each inside a fire perimeter held by volunteers.",
        },
        { t: "unknown", text: "Which nights they burn in 2027, and the rest of the daily schedule, have not been published." },
        {
          t: "table",
          caption: "2023, for a sense of the rhythm. Not the 2027 schedule.",
          head: ["Night", "What happened in 2023"],
          rows: [
            ["Friday", "Parade lineup at 7 PM. Fireworks and show, 9 to 11 PM."],
            ["Saturday", "Fire dancers, water fireworks and the Effigy, 9 to 11 PM."],
            ["Sunday", "Fire dances and the community Temple burn, 7 to 9 PM."],
          ],
        },
      ],
    },
    {
      id: "daily",
      title: "During the day",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Art tours", v: "2 PM and 4 PM, Friday and Saturday, with HeARTery." },
            {
              k: "Workshops and music",
              v: "Run by camps, free, all weekend.",
              note: "The live list is in the Dust app. See [Workshops and events](/workshops).",
            },
            {
              k: "Quiet hours",
              v: "3 AM to 10 AM.",
              note: "This is the 2026 sound policy as printed in the 2027 volunteer handbook. See [Sound](/sound).",
            },
            { k: "Kids", v: "Midnight curfew each night.", note: "See [Kids](/kids)." },
          ],
        },
      ],
    },
    {
      id: "leave",
      title: "Leaving",
      blocks: [
        {
          t: "theirs",
          text: "You are welcome to hang out until sunset, but please finish your pack up and load your vehicles by 5pm Monday.",
          by: "Love Burn, contact page",
          href: SOURCES.contact,
        },
        {
          t: "facts",
          rows: [
            { k: "Everyone out", v: "Monday, February 15 at 5 PM Eastern." },
            { k: "Staying later", v: "Late departures must be approved ahead of time." },
            { k: "Before you go", v: "Take everything you brought.", note: "See [Leave no trace](/leave-no-trace)." },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Official ticket store (gate and exodus times)", url: SOURCES.store },
    { label: "Ticket questions (builders, parking date)", url: SOURCES.ticketQuestions },
    { label: "Child tickets", url: SOURCES.children },
    { label: "Mutant vehicle registration", url: SOURCES.dmv },
    { label: "Volunteer sign up (art tours)", url: SOURCES.signup },
    { label: "Volunteer handbook (quiet hours, Effigy and Temple)", url: SOURCES.handbook },
    { label: "Contact page (2023 celebration schedule, Monday pack up)", url: SOURCES.contact },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "Survival guide", href: "/guide" },
  ],
};
