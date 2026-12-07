import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Quick links. The cheat sheet for returning burners.
export const page: PageDoc = {
  path: "/links",
  lede: "Been before and just need the link? Everything in one list, and who to write to when your show falls apart.",
  grammar: "editorial",
  sections: [
    {
      id: "tickets",
      title: "Tickets and passes",
      blocks: [
        { t: "p", text: "No tickets at the gate. No refunds. Tickets transfer through the official ticket site only." },
        {
          t: "rows",
          items: [
            { label: "Tickets", line: "The OMG round is on sale.", href: "/tickets", chip: { label: "Open", kind: "open" } },
            { label: "Parking, RVs and vans", line: "Every vehicle needs a pass. RV passes are by request.", href: "/vehicles" },
            { label: "Kids", line: "A child ticket for everyone under 18.", href: "/kids" },
            { label: "Mutant vehicles", line: "Art cars, golf carts and accessibility carts. Register by January 11, 2027.", href: "/mutant-vehicles", chip: { label: "Open", kind: "open" } },
            { label: "Waiver", line: "Signed before you get in.", href: "/waiver" },
          ],
        },
      ],
    },
    {
      id: "playground",
      title: "Find your playground",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "2027 theme", line: "SHOWTIME! Read the essay.", href: "/theme" },
            { label: "Theme camps", line: "What is being built for 2027.", href: "/camps" },
            { label: "Art", line: "The projects coming to the beach.", href: "/art" },
            { label: "Map", line: "The 2027 map is not out yet. Past maps are here.", href: "/map" },
            { label: "Workshops and events", line: "The live list is in the Dust app.", href: "/workshops" },
          ],
        },
        {
          t: "contacts",
          items: [
            { who: "Need a camp?", href: SOURCES.facebookGroup, label: "Love Burn Facebook group", note: "Where their links page sends people looking for campmates." },
            { who: "Camps and events", href: SOURCES.dust, label: "Dust app", note: "Camp and event listings, and maps." },
          ],
        },
      ],
    },
    {
      id: "belong",
      title: "Volunteer and belong",
      blocks: [
        {
          t: "theirs",
          text: "Love Burn is built by volunteers! You, me, us, them. Everyone is asked to volunteer at least 4 hours.",
          by: "Love Burn, links page",
          href: SOURCES.links,
        },
        {
          t: "rows",
          items: [
            { label: "Volunteer", line: "Pick your shifts. You need a ticket first.", href: "/volunteer", chip: { label: "Open", kind: "open" } },
            { label: "Consent and conduct", line: "Ask first, always.", href: "/consent" },
            { label: "Survival guide", line: "What to pack and what to leave.", href: "/guide" },
          ],
        },
      ],
    },
    {
      id: "create",
      title: "Create and co-create",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Run a theme camp", line: "Registration closed September 30, 2026. Updates only.", href: "/camps/organize", chip: { label: "Closed", kind: "closed" } },
            { label: "Art grants", line: "2027 proposals are closed.", href: "/art-grants", chip: { label: "Closed", kind: "closed" } },
            { label: "Fire and flame effects", line: "Fire circle registration, fire performers, fire safety volunteers.", href: "/fire" },
            { label: "Site operations (SOPP)", line: "Required reading for camp organizers: power, ops, camps.", href: "/sopp" },
          ],
        },
        {
          t: "callout",
          title: "Deliveries",
          text: "If someone without a ticket and wristband is delivering or collecting anything, an RV included, Love Burn asks for a Service Provider Alliance Temporary Pass Request. One form per delivery and one per pickup. The form is on [their links page](https://theloveburn.com/links).",
        },
      ],
    },
    {
      id: "contact",
      title: "“Who to contact when your show falls apart”",
      blocks: [
        {
          t: "theirs",
          text: "Please be very specific and include your phone number, name and pertinent details when emailing any of our leads. There are thousands of participants and only a few of us.",
          by: "Love Burn, links page",
          href: SOURCES.links,
        },
        {
          t: "contacts",
          items: [
            { who: "Tickets", email: "tickets@theloveburn.com", note: "Work days, 11 AM to 11 PM Eastern. Ops and power questions go here too, and get passed on." },
            { who: "General", email: "volunteers@theloveburn.com" },
            { who: "Placement", email: "placement@theloveburn.com" },
            { who: "Art", email: "art@theloveburn.com" },
            { who: "Mutant vehicles", email: "dmv@theloveburn.com" },
          ],
        },
      ],
    },
    {
      id: "channels",
      title: "Stay connected",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Facebook page", href: SOURCES.facebookPage, label: "@TheLoveBurn" },
            { who: "Facebook group", href: SOURCES.facebookGroup, label: "Love Burn group" },
            { who: "Instagram", href: SOURCES.instagram, label: "@theloveburn" },
            { who: "YouTube", href: SOURCES.youtube, label: "Love Burn channel" },
            { who: "Dust app", href: SOURCES.dust, label: "dust.events" },
            { who: "WhatsApp", email: "volunteers@theloveburn.com", note: "Groups by zone and interest. Write for the link, and say which camp or art project you are with." },
          ],
        },
        {
          t: "theirs",
          text: "Please avoid asking event questions on social media. The Social Media team does not have ticket or RV info.",
          by: "Love Burn, RV pass request",
          href: SOURCES.rv,
        },
      ],
    },
  ],
  sources: [
    { label: "Links to Everything Love Burn", url: SOURCES.links },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "Love Burn DMV", url: SOURCES.dmv },
  ],
  next: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
};
