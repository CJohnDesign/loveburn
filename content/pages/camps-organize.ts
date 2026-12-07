import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Run a theme camp. Grammar: split stage. The state on the left, the action on the right.
export const page: PageDoc = {
  path: "/camps/organize",
  lede: "2027 theme camp registration closed on September 30, 2026. If your camp is in, this page is for updates, tickets, sound and the build.",
  chip: { label: "Closed", kind: "closed" },
  headFacts: [
    { k: "Registration", v: "Closed Sep 30, 2026" },
    { k: "Updates", v: "Open, by form" },
    { k: "Builders arrive", v: "Wed, Feb 10, 2027" },
    { k: "Questions", v: "placement@theloveburn.com" },
  ],
  hero: { name: "drone-camps", alt: "A drone view of camps: buses, RVs, shade tents and a tall painted banner, with people gathering below." },
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "What a theme camp is",
      image: { name: "camp-tent-night", alt: "A white camp tent on the sand at night, its doorway lit in warm light and hung with lanterns." },
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: [
            "Theme Camps are an important part of Love Burn's culture.",
            "When you visit a Theme Camp, they are welcoming you into their personal creations. Keep them clean, be respectful and try to play their games.",
          ],
          by: "Love Burn, theme camp info",
          href: SOURCES.camps,
        },
        {
          t: "p",
          text: "Every camp is led by a TCO, a Theme Camp Organizer. The TCO registers the camp, speaks for it, and gets the camp's ticket codes.",
        },
        {
          t: "theirs",
          text: "You help bring the magic and we cannot thank you enough for herding cats, er, we mean campers.",
          by: "Love Burn, to camp organizers",
          href: SOURCES.campUpdates,
        },
      ],
    },
    {
      id: "status",
      title: "Where 2027 stands",
      band: "night",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "New camps", v: "Closed. Submissions ended September 30, 2026.", note: "No new registrations for 2027." },
            {
              k: "Is my camp in?",
              v: `Check the [list of submitted camps](${SOURCES.campDirectory}) on the official site.`,
            },
            {
              k: "Changes",
              v: `Updates only, through the [theme camp update form](${SOURCES.campUpdates}).`,
            },
          ],
        },
        { t: "unknown", text: "Love Burn has not said when registration opens for the next year." },
      ],
    },
    {
      id: "updates",
      title: "Send an update",
      band: "paper",
      blocks: [
        { t: "p", text: "Use the update form when one of these is true:" },
        {
          t: "list",
          items: [
            "Your number of campers changed.",
            "You need more or fewer camp ticket codes.",
            "Your site map changed a lot.",
            "You are adding art to your camp.",
            "You need to withdraw.",
          ],
        },
        {
          t: "callout",
          title: "What the form cannot do",
          text: [
            "The Placement volunteers do not have time to change your camp description or small details like a logo. Plan ahead.",
            "You cannot change from a Small Sound camp to Large Sound after approval.",
            "Members you add later will most likely be placed in Open Camping.",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Open the update form", href: SOURCES.campUpdates },
            { label: "Try the concept camp form", href: "/start/theme-camp", kind: "outline" },
          ],
          note: "The first button opens the official Love Burn site. The second is this concept's own form: it saves to the concept's database and reaches nobody at Love Burn.",
        },
      ],
    },
    {
      id: "tickets",
      title: "Camp ticket codes",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "Returning Theme Camps in good standing (which was almost everyone) were awarded most if not all of their Directed Theme Camp Tickets.",
          by: "Love Burn, theme camp info",
          href: SOURCES.camps,
        },
        {
          t: "facts",
          rows: [
            { k: "What a DTC is", v: "A Directed Theme Camp code. One code buys one entry ticket.", note: "Parking is separate." },
            { k: "Who has them", v: "Codes went by email to registered camp organizers in October, based on the applications received." },
            { k: "Early Bird price", v: "Codes had to be redeemed by December 6, 2026 to get it.", note: "That date has passed." },
            { k: "Placement", v: "Camp placement is based on the camp tickets registered.", note: "Their advice: secure your tickets so your camp gets placed." },
          ],
        },
        { t: "p", text: "Prices and the rest of the ticket rules are on [Tickets](/tickets)." },
      ],
    },
    {
      id: "build",
      title: "Before you build",
      band: "paper",
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Read the SOPP",
              text: "The Site Operations Program Protocols are required reading for every organizer. See [Site operations](/sopp).",
            },
            {
              title: "Know your sound class",
              text: "It is set at approval and does not go up. Quiet hours and what happens after a warning are on [Sound](/sound).",
            },
            {
              title: "Register fire",
              text: "Fire circles and flame effects are registered ahead of time. See [Fire and flame effects](/fire).",
            },
            {
              title: "Ask for heavy equipment",
              text: `Tell the Heavy Equipment leads what you need. Asking does not guarantee access. Today their [heavy equipment page](${SOURCES.heavyEquipment}) says the form is coming soon.`,
            },
            {
              title: "Flag your deliveries",
              text: `Anyone delivering or picking up without a ticket and wristband needs a temporary pass, one request per delivery and per pickup. The request form is on their [links page](${SOURCES.links}).`,
            },
            {
              title: "List your camp and events",
              text: `Love Burn uses the Dust app for camp and event listings. Organizers add their own. Start from the [workshops page](${SOURCES.workshops}).`,
            },
          ],
        },
        {
          t: "facts",
          rows: [
            {
              k: "Builders",
              v: "Builders named on your camp application can arrive Wednesday, February 10, 2027.",
              note: "They do not need a Work Access Pass. Builders only. Everyone else comes in at general entry on Thursday, February 11.",
            },
          ],
        },
        {
          t: "unknown",
          text: "The 2027 date by which camps must have their structures off site is not on the pages we read. The gate hours shown on the official site are from past years.",
        },
      ],
    },
    {
      id: "help",
      title: "Who to ask",
      band: "night",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Placement", email: "placement@theloveburn.com", note: "Placement updates." },
            {
              who: "Ops and power",
              email: "tickets@theloveburn.com",
              note: "Send the details here and the ticket team passes them to Ops.",
            },
          ],
        },
        {
          t: "p",
          text: "Be specific. Include your name, phone number and camp. There are thousands of participants and only a few leads.",
        },
      ],
    },
  ],
  sources: [
    { label: "Theme camp info for 2027", url: SOURCES.camps },
    { label: "Theme camp updates", url: SOURCES.campUpdates },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Heavy equipment request", url: SOURCES.heavyEquipment },
    { label: "Links to everything", url: SOURCES.links },
    { label: "Workshops and events", url: SOURCES.workshops },
  ],
  next: [
    { label: "Site operations (SOPP)", href: "/sopp" },
    { label: "Theme camps", href: "/camps" },
  ],
};
