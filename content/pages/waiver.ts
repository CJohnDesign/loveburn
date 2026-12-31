import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Waiver. What it is, what happens without it, and the official document.
export const page: PageDoc = {
  path: "/waiver",
  lede: "Everyone signs the waiver online before they arrive. No waiver, no entry.",
  cta: { label: "Read the waiver (PDF)", href: "/files/love-burn-waiver.pdf", kind: "solid" },
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What you are signing",
      blocks: [
        {
          t: "theirs",
          text: "If you decide to participate in the Love Burn, you are giving us consent that you willingly will sign a long and detailed waiver written in relatively simple but extremely boring legalese.",
          by: "Love Burn",
        },
        {
          t: "p",
          text: "At checkout you already agree to this line: “I knowingly and voluntarily accept and assume any and all risks of property damage and personal injury, including the possibility of serious bodily injury or even death.”",
        },
        {
          t: "theirs",
          text: "We are not babysitters. Neither are you.",
          by: "Love Burn",
        },
      ],
    },
    {
      id: "how",
      title: "How it works",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Buy your ticket", text: "Your ticket receipt and the link to sign your waiver come by email from **loveburn@ticketspice.com**. If you do not see it, check your spam folder. Questions? Email [tickets@theloveburn.com](mailto:tickets@theloveburn.com)." },
            { title: "Read it", text: "The full waiver is a [PDF](/files/love-burn-waiver.pdf)." },
            { title: "Sign it online", text: "Open the link in the email and sign. Every participant signs. A parent or legal guardian signs for anyone under 18." },
            { title: "Bring your ID", text: "Have your ticket and legal ID ready at the gate. The name on your ticket and waiver must match your ID." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Read the waiver (PDF)", href: "/files/love-burn-waiver.pdf", kind: "solid" }],
          note: "A 4 page PDF.",
        },
      ],
    },
    {
      id: "no",
      title: "If you do not sign",
      blocks: [
        {
          t: "theirs",
          text: "If you decline or refuse to turn in a properly signed waiver, you waive your right to participate. In other words, you said no and no means no. If you do not consent, you cannot enter the event. Your ticket will not be refunded.",
          by: "Love Burn",
        },
        {
          t: "p",
          text: "A ticket can still be transferred to someone else up to 7 days before the event. See [Tickets](/tickets).",
        },
      ],
    },
    {
      id: "help",
      title: "Questions",
      blocks: [
        {
          t: "contacts",
          items: [{ who: "Ticket team", email: "tickets@theloveburn.com", note: "Tickets, receipts and waiver links. Answered on work days from 11 AM to 11 PM Eastern." }],
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store, terms and fine print", url: SOURCES.store },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Waiver (PDF)", url: SOURCES.waiver },
  ],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "Tickets", href: "/tickets" },
  ],
};
