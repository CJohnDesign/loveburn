import type { PageDoc } from "@/lib/content";
import { SOURCES, ticket } from "@/lib/facts";

// Take part. Grammar: split stage. One row per way in, each with its state today.
export const page: PageDoc = {
  path: "/participate",
  lede: "You will not attend Love Burn. You participate. Here is every way in, and whether it is open today.",
  headFacts: [
    { k: "Asked of everyone", v: "4 volunteer hours" },
    { k: "States read", v: "December 7, 2026" },
  ],
  grammar: "bands",
  sections: [
    {
      id: "ways",
      title: "Pick your part",
      band: "paper",
      blocks: [
        {
          t: "rows",
          items: [
            {
              label: "Get a ticket",
              line: `On sale now. ${ticket.price} ${ticket.priceNote}. Nothing else opens without one.`,
              href: "/tickets",
              chip: { label: "Open", kind: "open" },
            },
            {
              label: "Volunteer",
              line: "Shifts are open to ticket holders. One 4 hour shift is the ask.",
              href: "/volunteer",
              chip: { label: "Open", kind: "open" },
            },
            {
              label: "Register a mutant vehicle",
              line: "Art cars and golf carts register with the Love Burn DMV by January 11, 2027. No on-site registration.",
              href: "/mutant-vehicles",
              chip: { label: "Open to Jan 11", kind: "open" },
            },
            {
              label: "Bring your kids",
              line: "Child ticket requests are open. Prices double after January 1.",
              href: "/kids",
              chip: { label: "Open", kind: "open" },
            },
            {
              label: "Spin fire or guard the burn",
              line: "Fire circle registration for camps, and sign up for fire performers and fire safety volunteers.",
              href: "/fire",
            },
            {
              label: "Teach or perform",
              line: "Workshops, music and talks are gifts, hosted by camps and listed in the Dust app. Connect with a camp to host yours.",
              href: "/workshops",
            },
            {
              label: "Bring art",
              line: "2027 proposals are closed. The early deadline was July 31, 2026 and the final one September 15, 2026.",
              href: "/art-grants",
              chip: { label: "Closed", kind: "closed" },
            },
            {
              label: "Run a theme camp",
              line: "2027 registration closed September 30, 2026. Registered camps can still send updates.",
              href: "/camps/organize",
              chip: { label: "Closed", kind: "closed" },
            },
          ],
        },
        {
          t: "unknown",
          text: "Love Burn has not said when art proposals and theme camp registration open for 2028.",
        },
      ],
    },
    {
      id: "why",
      title: "Burns are about doing",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "The first suggestion we offer is to change your mindset. You will not “attend” a burn, but rather, you do “participate.” Doesn’t that just feel better.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: [
            "Nothing is for sale and nobody is paid to entertain you. The camps, the art, the workshops and the people at the gate are all participants who showed up early.",
            "So bring something: a skill, a snack to share, a costume, four hours of your weekend.",
          ],
        },
      ],
    },
    {
      id: "small",
      title: "Small ways count",
      band: "paper",
      blocks: [
        {
          t: "list",
          items: [
            "Looking for campmates or a camp? Love Burn points people to its [Facebook group](https://www.facebook.com/groups/loveburngroup).",
            "No camp? Open Camping exists, with volunteers to help you settle in.",
            "Pack out everything you bring. See [Leave no trace](/leave-no-trace).",
            "Ask first, always. See [Consent and conduct](/consent).",
            "Give to the art fund. See [Donate to the art](/donate).",
          ],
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
            { who: "Tickets", email: "tickets@theloveburn.com", note: "Work days from 11 AM to 11 PM Eastern." },
            { who: "Volunteering", email: "volunteers@theloveburn.com" },
            { who: "Art", email: "art@theloveburn.com" },
            { who: "Camp placement", email: "placement@theloveburn.com" },
            { who: "Mutant vehicles", email: "dmv@theloveburn.com" },
          ],
        },
        {
          t: "p",
          text: "Be specific and include your name and phone number. In their words, there are thousands of participants and only a few of them.",
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Quick links", url: SOURCES.links },
    { label: "Volunteer", url: SOURCES.volunteer },
    { label: "Art submissions", url: SOURCES.art },
    { label: "Theme camp info", url: SOURCES.camps },
    { label: "Mutant vehicles (DMV)", url: SOURCES.dmv },
    { label: "Workshops", url: SOURCES.workshops },
    { label: "Research notes, with the poster deadlines", url: SOURCES.research },
  ],
  next: [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Tickets", href: "/tickets" },
  ],
};
