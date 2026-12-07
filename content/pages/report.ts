import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// File a report. The on-site routes come first. The form is a concept.
export const page: PageDoc = {
  path: "/report",
  lede: "Something happened and you want Love Burn to know. Here is who to find on site, and how to report after you are home.",
  grammar: "editorial",
  sections: [
    {
      id: "now",
      title: "If it is happening now",
      blocks: [
        {
          t: "callout",
          title: "This page is not monitored",
          text: "In an emergency, find a Ranger or anyone with an event radio. Do not wait on a web form.",
        },
        {
          t: "theirs",
          text: "If you are at the event, the quickest course of action is to find a Ranger and report the situation immediately.",
          by: "Love Burn, code of conduct",
          href: SOURCES.consent,
        },
        {
          t: "facts",
          rows: [
            { k: "Rangers", v: "Any Ranger on duty, or the Ranger Station." },
            { k: "COC station", v: "The Code of Conduct station at Gate." },
            { k: "Consent team", v: "In the Greeter tent." },
            { k: "Sanctuary", v: "A volunteer department listed in the handbook." },
            { k: "Medical", v: "ESD runs two medical stations." },
            { k: "Hazards", v: "Unsafe art or fire: tell a Ranger or anyone with an event radio." },
          ],
        },
        { t: "unknown", text: "Where these stations sit in 2027. The 2027 map is not out." },
      ],
    },
    {
      id: "after",
      title: "After the event",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Organizers", email: "volunteers@theloveburn.com", note: "The address their code of conduct gives for reports." },
            { who: "Ranger reports", href: "https://theloveburn.com/feedback", label: "Love Burn’s feedback form", note: "It links to the Rangers’ own report site, tickets.loveburnrangers.org. That address did not load on December 7, 2026." },
          ],
        },
        { t: "p", text: "For general notes on how the event went, use [Feedback](/feedback)." },
      ],
    },
    {
      id: "form",
      title: "Report form",
      blocks: [
        { t: "p", text: "Today “File A Report” in their menu opens the conduct page, which has no form. This is what one could look like." },
        {
          t: "form",
          id: "report",
          fields: [
            { name: "what", label: "What happened", type: "textarea", required: true, hint: "Say as much or as little as you want." },
            { name: "where", label: "Where and when", hint: "A camp, a zone, a day, a rough time." },
            { name: "name", label: "Your name" },
            { name: "email", label: "Email", type: "email" },
            { name: "contact", label: "May we contact you?", type: "select", options: ["Yes", "No"] },
          ],
          submit: "Send report",
          done: "On the real site this would go to the queue of the Ranger and Consent leads. To report for real today, find a Ranger on site, write to [volunteers@theloveburn.com](mailto:volunteers@theloveburn.com), or use [Love Burn’s feedback form](https://theloveburn.com/feedback).",
        },
      ],
    },
    {
      id: "what-counts",
      title: "What to report",
      blocks: [
        {
          t: "list",
          items: [
            "Abusive, intimidating, threatening or unsafe behavior.",
            "A consent violation, including photos taken or posted without a yes.",
            "Unsafe art, fire, biking or driving.",
            "Damage to the park, its plants or its animals.",
          ],
        },
        { t: "p", text: "The full list is on [Consent and conduct](/consent)." },
        { t: "unknown", text: "What happens to a report after it is filed, and how long an answer takes." },
      ],
    },
  ],
  sources: [
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "Feedback form", url: SOURCES.feedback },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
  ],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "Contact", href: "/contact" },
  ],
};
