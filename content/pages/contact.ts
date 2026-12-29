import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Contact. Their contact page: the ticket email, what Love Burn is, the dates, the Facebook links.
// The who-to-email list is from their links page.
export const page: PageDoc = {
  path: "/contact",
  lede: "Questions? Email tickets@theloveburn.com. The email team responds from 11am to 11pm EST.",
  hero: { name: "costume-hats", alt: "Two people in costume hats, one in white bunny ears and one in a green top hat, smiling." },
  cta: { label: "Email tickets@theloveburn.com", href: "mailto:tickets@theloveburn.com" },
  grammar: "editorial",
  sections: [
    {
      id: "who",
      title: "Who to email",
      blocks: [
        {
          t: "theirs",
          text: "Please be very specific and include your phone number, name and pertinent details when emailing any of our leads. There are thousands of participants and only a few of us.",
          by: "Love Burn",
          href: "/links",
        },
        {
          t: "contacts",
          items: [
            { who: "Ticket questions", email: "tickets@theloveburn.com", note: "The email team responds from 11am to 11pm EST." },
            { who: "General questions", email: "volunteers@theloveburn.com" },
            { who: "Placement updates", email: "placement@theloveburn.com" },
            { who: "OPS / power questions", email: "tickets@theloveburn.com", note: "Send details and they will direct to Ops." },
            { who: "Art", email: "art@theloveburn.com" },
            { who: "Mutant vehicles", email: "dmv@theloveburn.com" },
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Ticket site", href: "https://loveburn.ticketspice.com/loveburn" },
            { label: "Get updates", href: "/news#updates", kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "what",
      title: "What is Love Burn?",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "The Love Burn is an annual beachfront camping event developed by Burners for Burners hosted in South Florida. We welcome creators from the United States and the World to expand the limits of imagination.",
            "**Event dates.** February 11-14, 2027 in Miami, Florida, with final exodus on Monday, February 15th. You are welcome to hang out until sunset, but please finish your pack up and load your vehicles by 5pm Monday. Gate hours are on [Dates and schedule](/schedule).",
            "**Mission.** To grow a happy, prosperous community that encourages small to large-scale interactive art and music.",
            "**Volunteer-run.** Our team is made up of amazing volunteers who contribute before, during and after the event. This is NOT a festival. There are NO VENDORS. It is a community gathering of like minded people.",
          ],
        },
        { t: "list", items: ["TICKETS REQUIRED FOR ENTRY INTO EVENT.", "NO TICKETS SOLD AT DOOR.", "NO REFUNDS."] },
        { t: "cta", items: [{ label: "Get tickets", href: "/tickets" }] },
      ],
    },
    {
      id: "community",
      title: "Find the community",
      fold: true,
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Join our FB community", href: "https://www.facebook.com/theloveburn", label: "@TheLoveBurn" },
            { who: "Join our FB group", href: "https://www.facebook.com/groups/loveburngroup", label: "Love Burn group" },
            { who: "Instagram", href: SOURCES.instagram, label: "@theloveburn" },
            { who: "YouTube", href: SOURCES.youtube, label: "Love Burn channel" },
            {
              who: "WhatsApp groups",
              email: "volunteers@theloveburn.com",
              note: "By zone and interest. Email to get the link. Specify which camp or art project you are part of.",
            },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Contact, theloveburn.com/contact", url: SOURCES.contact },
    { label: "Links to everything, theloveburn.com/links", url: SOURCES.links },
  ],
  next: [
    { label: "FAQ", href: "/faq" },
    { label: "Quick links", href: "/links" },
  ],
};
