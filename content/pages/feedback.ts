import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Feedback. The after-event form, and where an incident goes instead.
export const page: PageDoc = {
  path: "/feedback",
  lede: "The burn is over, you are home, and you have thoughts. Good. Tell the people who can use them.",
  grammar: "editorial",
  sections: [
    {
      id: "where",
      title: "Where feedback goes today",
      blocks: [
        {
          t: "p",
          text: "Love Burn's feedback form is an Airtable form on the official site. It is the real one.",
        },
        {
          t: "cta",
          items: [{ label: "Open the official feedback form", href: SOURCES.feedback }],
          note: "This opens a form run by Love Burn on Airtable. Nothing is collected on this concept site.",
        },
      ],
    },
    {
      id: "not-feedback",
      title: "If it is more than feedback",
      blocks: [
        {
          t: "list",
          items: [
            "An issue for the Rangers has its own place: the Ranger report site, tickets.loveburnrangers.org, linked from their feedback form. That address did not load on December 7, 2026.",
            "A consent or conduct problem belongs on [File a report](/report).",
            "Still at the event? Find a Ranger. That is the quickest way, every time.",
          ],
        },
      ],
    },
    {
      id: "form",
      title: "How it could work here",
      blocks: [
        {
          t: "p",
          text: "On a rebuilt site the form would sit on the page, fit a phone, and go to the lead of the department you name.",
        },
        {
          t: "form",
          id: "feedback",
          fields: [
            { name: "worked", label: "What worked?", type: "textarea", required: true },
            { name: "fix", label: "What should be fixed?", type: "textarea", required: true },
            {
              name: "department",
              label: "Which team is it about?",
              type: "select",
              options: ["Placement & Gate", "Greeters", "Rangers", "Shuttles", "Parking", "LNT", "Ice", "Kidsville", "Something else"],
            },
            { name: "email", label: "Email", type: "email", hint: "Only if you want an answer." },
          ],
          submit: "Send feedback",
          done: `Your feedback stayed on this page. To be heard, use [the official feedback form](${SOURCES.feedback}).`,
        },
      ],
    },
    {
      id: "better",
      title: "Want to make it better?",
      blocks: [
        {
          t: "p",
          text: "Their answer to most feedback is an invitation. Under the gate hours they write: “Want to make it better? Volunteer for CheckIn, Gate or Placement!”",
        },
        { t: "cta", items: [{ label: "See how to volunteer", href: "/volunteer", kind: "outline" }] },
      ],
    },
  ],
  sources: [
    { label: "Feedback form, theloveburn.com/feedback", url: SOURCES.feedback },
    { label: "Code of conduct page", url: SOURCES.consent },
  ],
  next: [
    { label: "File a report", href: "/report" },
    { label: "Volunteer", href: "/volunteer" },
  ],
};
