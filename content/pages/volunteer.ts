import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Volunteer. Grammar: split stage. The state, then the action.
export const page: PageDoc = {
  path: "/volunteer",
  lede: "Everyone is asked for at least 4 hours. Shifts are open to ticket holders.",
  hero: { name: "volunteer-crew", alt: "Seven volunteers standing and sitting on a blue telehandler in the sun, pointing and laughing." },
  cta: { label: "Sign up on the official site", href: SOURCES.signup },
  chip: { label: "Shifts open", kind: "open" },
  headFacts: [
    { k: "The ask", v: "1 shift, 4 hours" },
    { k: "You need", v: "A ticket first" },
    { k: "Rule one", v: "Be sober" },
  ],
  gallery: {"title": "The build", "kicker": "Heavy lifting", "items": [{"name": "build-domes", "alt": "A telehandler parked on the sand beside geodesic domes going up in daylight.", "caption": "Domes going up, a still from their video. Photo: theloveburn.com. No credit shown."}, {"name": "excavator-lights", "alt": "An excavator wrapped in string lights at night.", "caption": "Heavy equipment, dressed for the night. Photo: theloveburn.com. No credit shown."}]},
  grammar: "bands",
  sections: [
    {
      id: "why",
      title: "Why everyone gives 4 hours",
      band: "paper",
      image: { name: "volunteer-lnt", alt: "Four volunteers in a golf cart on a sunny day, under a Love Burn sign with a pink heart." },
      blocks: [
        {
          t: "theirs",
          text: "Seriously, this event only happens because YOU VOLUNTEER for the actual event (not just your camp).",
          by: "Love Burn, survival guide",
          href: SOURCES.survival,
        },
        {
          t: "p",
          text: [
            "Love Burn is run by volunteers, before, during and after the event. Most of the leads give hundreds of hours a year, some thousands.",
            "Everyone still buys a ticket. Their line: it's like splitting a meal with friends, everyone pitches in. So please don't ask for a free volunteer ticket this year. Earn one for next year instead.",
          ],
        },
      ],
    },
    {
      id: "ladder",
      title: "What your hours earn",
      band: "night",
      blocks: [
        { t: "ladder" },
        {
          t: "p",
          text: "The discount and the free ticket are for the following year. Low income ticket holders give 8 hours. See [Low income tickets](/tickets/low-income).",
        },
      ],
    },
    {
      id: "signup",
      title: "Three steps to a shift",
      band: "paper",
      fold: false,
      image: { name: "volunteer-night", alt: "Five volunteers on a utility cart at night. One makes a heart with her hands." },
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Register",
              text: "Sign up on the official volunteer page with your ticket in hand. The teams you select decide which schedules you can see.",
            },
            {
              title: "Find your personal link",
              text: "Once your application is processed, an email from SHIFTHAPPENS carries your own volunteer portal link. Use that link, and only that link, to change your schedule.",
            },
            {
              title: "Pick your shifts",
              text: "Browse the schedules for your teams. Add more teams to see more. Only pick shifts you can physically do, and avoid overlaps.",
            },
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Sign up on the official site", href: SOURCES.signup, kind: "solid" },
            { label: "Get a ticket first", href: "/tickets", kind: "outline" },
            { label: "Try the concept signup", href: "/start/volunteer", kind: "outline" },
          ],
          note: "The first button opens Love Burn's own sign up. The third is this concept's form: it reaches nobody at Love Burn.",
        },
        {
          t: "callout",
          title: "Ticket first",
          text: "“All volunteers must have ticket in hand before selecting volunteer shifts.” Can't find the SHIFTHAPPENS email? Write to [volunteers@theloveburn.com](mailto:volunteers@theloveburn.com) and they will resend your link.",
        },
      ],
    },
    {
      id: "departments",
      title: "Departments",
      band: "night",
      blocks: [
        {
          t: "p",
          text: "The volunteer handbook lists these teams. Pick what suits you: some stand at a gate, some drive a cart, some carry ice.",
        },
        {
          t: "list",
          items: [
            "**Front door:** Greeters, Placement and Gate, Placement Concierge, Ticketing, Parking Navigation and Towing, Shuttles",
            "**Safety:** Rangers, Sanctuary, Consent, ESD medical, Fire Perimeter",
            "**Build and run:** DPW, Power, Production (HOT and PA), Operations, Quartermaster, Boneyard, DTF (the Digital Tech Team)",
            "**Care:** Accessibility, Kidsville, Commissary, Ice, Open Camping Maestro, Volunteer Headquarters",
            "**Art and wheels:** Art (HeARTery), DMV",
            "**Leaving it clean:** LNT",
            "**Also in the directory:** FAST, FAPS, PROBE Explorers",
          ],
        },
        {
          t: "unknown",
          text: "Which teams still need people changes by the hour. The live fill counts are on the official sign up, not here.",
        },
        { t: "p", text: "What each team does is in the [Volunteer handbook](/volunteer/handbook)." },
      ],
    },
    {
      id: "medical",
      title: "Medical volunteers",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: "ESD is the medical team. It runs two medical stations on site and signs up its volunteers on a separate form.",
        },
        {
          t: "cta",
          items: [{ label: "ESD and medical form on the official site", href: SOURCES.esd, kind: "outline" }],
          note: "Their volunteer page labels this form “Coming Soon” in one place and links it in another. If it is closed, write to volunteers@theloveburn.com.",
        },
      ],
    },
    {
      id: "help",
      title: "Questions",
      band: "night",
      blocks: [
        {
          t: "contacts",
          items: [{ who: "Volunteer team", email: "volunteers@theloveburn.com", note: "Include your name, phone number and the details." }],
        },
      ],
    },
  ],
  sources: [
    { label: "Volunteer page", url: SOURCES.volunteer },
    { label: "Volunteer sign up", url: SOURCES.signup },
    { label: "Volunteer handbook (PDF)", url: SOURCES.handbook },
    { label: "Meet the hearts behind Love Burn", url: SOURCES.volunteerTeam },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Code of conduct page, ticket policy", url: SOURCES.consent },
  ],
  next: [
    { label: "Volunteer handbook", href: "/volunteer/handbook" },
    { label: "Take part", href: "/participate" },
  ],
};
