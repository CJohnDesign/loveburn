import type { PageDoc } from "@/lib/content";
import { SOURCES, keyDates, type KeyDate } from "@/lib/facts";

// Dates and schedule. Grammar: editorial. Gate hours come from Love Burn's
// own check-in and arrival guide (their /gatehours page, updated 12/7/2026).
// Then one timeline of every date, next deadline first (the dates block marks it).
const extra: KeyDate[] = [
  {
    when: "Wed, Feb 10",
    iso: "2027-02-10",
    what: "Theme camp and art builders only. Listed builders do not need a Work Access Pass.",
    source: SOURCES.ticketQuestions,
  },
  {
    when: "Fri and Sat, 2 PM and 4 PM",
    iso: "2027-02-12",
    what: "Art tours with HeARTery, the art team.",
    source: SOURCES.signup,
  },
  {
    when: "Tue, Feb 16, 6 PM",
    iso: "2027-02-16",
    what: "Final exodus. Theme camp and art teardown only.",
    source: "/files/love-burn-2027-arrival-guide.png",
  },
];

const timeline = [...keyDates, ...extra].sort((a, b) => a.iso.localeCompare(b.iso));

const GUIDE = "/files/love-burn-2027-arrival-guide.png";

export const page: PageDoc = {
  path: "/schedule",
  lede: "February 11 to 14, 2027. Arrive before Placement closes. Offsite by 5 PM Monday.",
  headFacts: [
    { k: "General entry", v: "Thu, Feb 11, 10 AM ET" },
    { k: "Event", v: "Feb 11-14, 2027" },
    { k: "Off site by", v: "Mon, Feb 15, 5 PM ET" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "gate-hours",
      title: "Gate, Placement, Shuttle and Wristband Check-In hours",
      blocks: [
        {
          t: "p",
          text: "Subject to change at any time. Updated 12/7/2026. All times Eastern. Thursday to Saturday there is limited shuttle capacity from midnight to 2 AM.",
        },
        {
          t: "table",
          caption: "Event days. Welcome home.",
          head: ["", "Thu Feb 11", "Fri Feb 12", "Sat Feb 13", "Sun Feb 14"],
          rows: [
            ["Check-in", "8 AM to 11:30 PM", "8 AM to 11:30 PM", "8 AM to 6 PM", "No new entries"],
            ["Placement", "8:30 AM to 11 PM", "8:30 AM to 10 PM", "8:30 AM to noon", "Re-entry only"],
            ["Shuttle", "8:30 AM to midnight", "8:30 AM to midnight", "8:30 AM to midnight", "10:30 AM to midnight"],
            ["Gate", "8 AM to midnight", "8 AM to midnight", "8 AM to midnight", "8 AM to 6 PM, re-entry only"],
          ],
        },
        {
          t: "callout",
          title: "Arrive before Placement closes",
          text: "No new arrival vehicles may enter after Placement hours, even if check-in is still open. It is for the safety of everyone.",
        },
        {
          t: "cta",
          items: [{ label: "Open file of gate hours", href: GUIDE, kind: "solid" }],
          note: "The ticket store says general entry begins Thursday, February 11 at 10 AM Eastern. Early arrivals and late departures must be pre-approved.",
        },
        {
          t: "p",
          text: "Please VOLUNTEER more to help insure things keep running! Love Burn takes more than 14,000 volunteer hours. Shuttle, Parking and Placement need you. [Volunteer](/volunteer).",
        },
      ],
    },
    {
      id: "early",
      title: "Early access",
      fold: true,
      blocks: [
        {
          t: "table",
          caption: "Before the event. Early arrival must be pre-approved.",
          head: ["Day", "Who", "Hours"],
          rows: [
            ["Sun Feb 7 and Mon Feb 8", "Work Access Pass required", "Check-in 8 AM to 11:30 PM"],
            ["Tue Feb 9", "Work Access Pass required", "Check-in 8 AM to 11:30 PM. Placement 8:30 AM to 10 PM"],
            [
              "Wed Feb 10",
              "Theme camp and art builders only",
              "Check-in 8 AM to 11:30 PM. Placement 8:30 AM to 11 PM. Shuttle 8:30 AM to midnight. Gate 8 AM to midnight",
            ],
          ],
        },
        {
          t: "p",
          text: "Builders listed by their theme camp or art project do not need a Work Access Pass to arrive Wednesday, February 10. Builders only. Everyone else arrives Thursday at general entry.",
        },
      ],
    },
    {
      id: "late",
      title: "Arriving after Placement is closed",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "After hours, services are limited or unavailable. Plan to arrive on time: late arrivals may need to wait outside the venue overnight.",
        },
        {
          t: "facts",
          rows: [
            {
              k: "Theme camper",
              v: "If your camp is already placed, you can walk in with gear. A member of your camp MUST meet you at the Gate.",
              note: "Park in D Lot until 8:30 AM. Ask the people in yellow vests or a green NIPS shirt (NIPS = Navigation Ingress Parking Safety).",
            },
            {
              k: "Open camper or open RV",
              v: "Talk with a NIPS volunteer in a yellow vest or long sleeve light green shirt to see where to park for the night.",
              note: "Don’t get too comfortable. RVs: do NOT move slides out unless they can quickly be retracted. Do not open canopies!",
            },
            {
              k: "Everyone arriving late",
              v: "Be back at your vehicle at 8:30 AM sharp to get placed and get your vehicle out of D Lot.",
              note: "D Lot is a temporary spot. You are welcome to walk in once your official wristbands are on and your vehicle is parked in the right place for the night.",
            },
          ],
        },
        { t: "p", text: "Thanks, Placement Crew." },
      ],
    },
    {
      id: "exodus",
      title: "Exodus",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Mon Feb 15", v: "Campers packed up by 2 PM. Offsite by 5 PM.", note: "Shuttle 8 AM to 2 PM. Gate 8 AM to 6 PM, exodus only." },
            { k: "Tue Feb 16", v: "Theme camp and art teardown only.", note: "Final exodus by 6 PM." },
          ],
        },
        {
          t: "theirs",
          text: "You are welcome to hang out until sunset, but please finish your pack up and load your vehicles by 5pm Monday.",
          by: "Love Burn, contact page",
        },
        { t: "p", text: "Take everything you brought. See [Leave no trace](/leave-no-trace)." },
      ],
    },
    {
      id: "timeline",
      title: "Every date",
      fold: true,
      blocks: [
        { t: "dates", items: timeline },
        {
          t: "p",
          text: [
            "Already closed: art proposals and theme camp registration (September 30, 2026).",
            "Parking price: the ticket questions page says it goes up Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1.",
            "Tickets and parking passes are transferable up to 7 days before the event.",
          ],
        },
      ],
    },
    {
      id: "daily",
      title: "During the event",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Ceremonies and performances", v: "2027 ceremony and performance schedule to be announced." },
            { k: "Art tours", v: "2 PM and 4 PM, Friday and Saturday, with HeARTery." },
            {
              k: "Workshops and music",
              v: "Hosted by theme camps. Free.",
              note: "Listings are in the Dust app. See [Workshops and events](/workshops).",
            },
            { k: "Quiet hours", v: "3 AM to 10 AM.", note: "From the volunteer handbook. See [Sound](/sound)." },
            { k: "Kids", v: "Midnight curfew each night.", note: "See [Kids](/kids)." },
          ],
        },
        {
          t: "table",
          caption: "Celebration times from 2023, as still listed on the contact page.",
          head: ["Night", "2023"],
          rows: [
            ["Friday", "7 PM parade lineup. 9 to 11 PM fireworks and show."],
            ["Saturday", "9 to 11 PM fire dancers, water fireworks, Effigy."],
            ["Sunday", "7 to 9 PM fire dances, community Temple burns."],
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Gate hours (updated 12/7/2026)", url: "https://theloveburn.com/gatehours" },
    { label: "Official ticket store (general entry and exodus times)", url: SOURCES.store },
    { label: "Ticket questions (builders, parking date)", url: SOURCES.ticketQuestions },
    { label: "Child tickets", url: SOURCES.children },
    { label: "Mutant vehicle registration", url: SOURCES.dmv },
    { label: "Volunteer sign up (art tours)", url: SOURCES.signup },
    { label: "Volunteer handbook (quiet hours)", url: SOURCES.handbook },
    { label: "Contact page (2023 celebration schedule, Monday pack up)", url: SOURCES.contact },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "Survival guide", href: "/guide" },
  ],
};
