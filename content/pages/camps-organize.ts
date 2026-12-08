import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const UPDATE_FORM = "https://airtable.com/appPFpEUsroLJZiWX/pag3DaYcRKlEtyEhn/form";
const REG_FORM = "https://airtable.com/appPFpEUsroLJZiWX/pagLWYyown8JH8Vwh/form";
const SOPP = "https://sites.google.com/theloveburn.com/loveburnsopp/sopp";

// Run a theme camp. Grammar: split stage. The state on the left, the action on the right.
export const page: PageDoc = {
  path: "/camps/organize",
  lede: "2027 theme camp submissions closed September 30, 2026. Updates only. No new registrations.",
  cta: { label: "2027 theme camp update form", href: UPDATE_FORM },
  chip: { label: "Closed", kind: "closed" },
  headFacts: [
    { k: "Registration", v: "Closed Sep 30, 2026" },
    { k: "Updates", v: "Updates only, by form" },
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
        },
        {
          t: "p",
          text: "Theme Camps are guided by their amazing TCOs. TCO = Theme Camp Organizer. You help bring the magic and we cannot thank you enough for herding cats, er, we mean campers.",
        },
      ],
    },
    {
      id: "updates",
      title: "2027 updates only",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "TCOs are the best. We LOVE Theme Camp Organizers! You are the voice of your camp and we totally appreciate you! Please let us know how we can best help you in this form.",
          by: "Love Burn, to camp organizers",
        },
        {
          t: "list",
          items: [
            "Did your number of campers change?",
            "Do you need more or less DTCs?",
            "Did your site map dramatically change?",
            "Do you need to withdraw?",
            "Are you adding art to your camp?",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Theme camp updates only", href: UPDATE_FORM },
            { label: "Zone map", href: "/map", kind: "outline" },
            { label: "Read the SOPP", href: SOPP, kind: "outline" },
          ],
          note: `Theme camp registration: SUBMISSIONS CLOSED, September 30, 2026. The [theme camp registration form](${REG_FORM}) is still linked for reference.`,
        },
        {
          t: "callout",
          title: "Please plan ahead",
          text: [
            "Our team of dedicated Placement volunteers does NOT have time to change your camp description or small details like logo changes.",
            "You can NOT change from a Small Sound Camp to Large Sound after approval.",
            "If you are adding members later, they will most likely be placed in Open Camping.",
          ],
        },
      ],
    },
    {
      id: "list",
      title: "Was your theme camp submitted?",
      band: "paper",
      fold: true,
      blocks: [
        { t: "p", text: "Check here, or on [Theme camps](/camps)." },
        {
          t: "embed",
          title: "Registered 2027 theme camp list",
          src: "https://airtable.com/embed/appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz?viewControls=on",
          open: "https://airtable.com/appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz",
          height: 640,
        },
        {
          t: "embed",
          title: "Registered 2027 theme camp spreadsheet",
          src: "https://airtable.com/embed/appPFpEUsroLJZiWX/shrmiTuHTK1LEIFQj?viewControls=on",
          open: "https://airtable.com/appPFpEUsroLJZiWX/shrmiTuHTK1LEIFQj",
          height: 640,
        },
        { t: "videos", items: [{ id: "WALbrflh6_0", title: "Theme camp video" }] },
      ],
    },
    {
      id: "tickets",
      title: "DTCs: Directed Ticket Codes",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: "Returning Theme Camps in good standing (which was almost everyone) were awarded most if not all of their Directed Theme Camp Tickets. DTC Ticket Codes were released in October based on applications received. We rely on you accurately estimating your camp needs for DTCs and do not include expected artist tickets.",
          by: "Love Burn, theme camp info",
        },
        {
          t: "facts",
          rows: [
            { k: "What a DTC is", v: "Each DTC code buys 1 entry ticket only.", note: "Does not include a parking pass." },
            { k: "Who has them", v: "Codes are with your Theme Camp Organizer." },
            { k: "Early Bird price", v: "Redeem by Sunday, December 6, 2026 before midnight." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Redeem DGS now", href: "https://loveburn.ticketspice.com/loveburn", kind: "outline" }],
          note: "The rest of the ticket rules are on [Tickets](/tickets).",
        },
      ],
    },
    {
      id: "build",
      title: "Before you build",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "list",
          items: [
            `**Read the SOPP.** All TCOs read the Operations [Site Operations Program Protocols (SOPP)](${SOPP}). See [Site operations](/sopp).`,
            "**Fire.** Theme camp fire circles and flame effects register first. See [Fire and flame effects](/fire).",
            "**Deliveries of RVs or anything.** If a delivery is made by someone without a ticket and a wristband, fill out the [Service Provider Alliance Temporary Pass Request](https://airtable.com/appcWoxRFXu1uoCwY/shrRsLyMdH7CK4qj8) once for every delivery and every pickup.",
            "**Dust.** Add your [theme camp listing](https://edit.dust.events/loveburn/camps) and your [events](https://edit.dust.events/loveburn/events) in Dust. See [Workshops and events](/workshops).",
            "**Builders.** Builders listed on your camp application do not need a Work Access Pass to arrive on Wednesday, February 10. Builders only. Everyone else arrives Thursday, February 11, 2027 at General Entry. Hours are on [Dates and schedule](/schedule).",
          ],
        },
      ],
    },
    {
      id: "heavy",
      title: "Need heavy equipment?",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "Does your art project or theme camp need heavy equipment? **Form coming soon.**",
            "The form notifies the Heavy Equipment leads of your desires and plans. Filling it out does NOT guarantee you access to anything, but it is the first step.",
          ],
        },
        { t: "cta", items: [{ label: "Read SOPP", href: SOPP, kind: "outline" }] },
      ],
    },
    {
      id: "help",
      title: "Who to ask",
      band: "night",
      fold: true,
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
          text: "Be very specific. Include your phone number, name and the details. There are thousands of participants and only a few of us.",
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
