import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Contact. Who answers what, and when. Not an FAQ.
export const page: PageDoc = {
  path: "/contact",
  lede: "Who answers what, and when. It is a small team of volunteers, so check the [FAQ](/faq) first.",
  hero: { name: "costume-hats", alt: "Two people in costume hats, one in white bunny ears and one in a green top hat, smiling." },
  grammar: "editorial",
  sections: [
    {
      id: "first",
      title: "Before you write",
      blocks: [
        {
          t: "theirs",
          text: "Please be very specific and include your phone number, name and pertinent details when emailing any of our leads. There are thousands of participants and only a few of us.",
          by: "Love Burn, links page",
          href: SOURCES.links,
        },
        {
          t: "list",
          items: [
            "Most answers are already written down. Try the [FAQ](/faq) and the [Survival guide](/guide).",
            "Something went wrong and someone was hurt, scared or crossed? Go to [File a report](/report). At the event, find a Ranger.",
            "Email, do not post. Their words: “Please avoid asking event questions on social media. The Social Media team does not have ticket or RV info.”",
          ],
        },
      ],
    },
    {
      id: "who",
      title: "Who to contact when your show falls apart",
      blocks: [
        {
          t: "contacts",
          items: [
            {
              who: "Tickets",
              email: "tickets@theloveburn.com",
              note: "Answered on work days from 11 AM to 11 PM Eastern. Ops and power questions go here too, and the ticket team passes them on.",
            },
            {
              who: "General",
              email: "volunteers@theloveburn.com",
              note: "Volunteering, general questions, and the links to the WhatsApp groups. Say which camp or art project you are with.",
            },
            { who: "Placement", email: "placement@theloveburn.com", note: "Placement updates for camps and art." },
            { who: "Art", email: "art@theloveburn.com", note: "Art proposals, grants and community graphics." },
            { who: "Mutant vehicles", email: "dmv@theloveburn.com", note: "Art cars, golf carts and the Love Burn DMV." },
          ],
        },
        {
          t: "unknown",
          text: "Only the ticket team publishes its hours. How fast the other addresses answer is not stated.",
        },
      ],
    },
    {
      id: "form",
      title: "Or use one form",
      blocks: [
        {
          t: "p",
          text: "On a rebuilt site, one form would send your question to the right team, so you would not need to know which address is which.",
        },
        {
          t: "form",
          id: "contact",
          fields: [
            {
              name: "topic",
              label: "What is it about?",
              type: "select",
              options: ["Tickets", "Volunteering", "Placement", "Art", "Mutant vehicles", "Something else"],
              required: true,
            },
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone", type: "tel", hint: "They ask for one, so a lead can call you back." },
            { name: "message", label: "Your question", type: "textarea", required: true, hint: "Be specific. Ticket name, camp name, dates." },
          ],
          submit: "Send my question",
          done: "Your question did not go anywhere. To reach Love Burn today, email the address above that fits, starting with [tickets@theloveburn.com](mailto:tickets@theloveburn.com).",
        },
      ],
    },
    {
      id: "community",
      title: "Find the community",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Facebook group", href: SOURCES.facebookGroup, label: "Love Burn group", note: "Where people look for campmates or a camp." },
            { who: "Facebook page", href: SOURCES.facebookPage, label: "@TheLoveBurn" },
            { who: "Instagram", href: SOURCES.instagram, label: "@theloveburn", note: "Where their latest updates go." },
            { who: "YouTube", href: SOURCES.youtube, label: "Love Burn channel" },
            {
              who: "WhatsApp",
              email: "volunteers@theloveburn.com",
              note: "Groups by zone and interest. Email to ask for the link.",
            },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Links to everything, theloveburn.com/links", url: SOURCES.links },
    { label: "Ticket questions (ticket team hours)", url: SOURCES.ticketQuestions },
    { label: "Contact, theloveburn.com/contact", url: SOURCES.contact },
    { label: "RV pass request (the social media line)", url: SOURCES.rv },
  ],
  next: [
    { label: "FAQ", href: "/faq" },
    { label: "File a report", href: "/report" },
  ],
};
