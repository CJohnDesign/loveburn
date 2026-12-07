import type { PageDoc } from "@/lib/content";

// Privacy. A note for this concept site, true to how it is built.
export const page: PageDoc = {
  path: "/privacy",
  lede: "This is a redesign concept, not the official site. It collects nothing about you. Here is exactly what it does.",
  grammar: "editorial",
  sections: [
    {
      id: "this-site",
      title: "What this site does",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Analytics", v: "None." },
            { k: "Ads and tracking", v: "None." },
            { k: "Accounts", v: "None for visitors.", note: "The admin demo and My burn sit behind a sign-in link. Only seeded demo accounts exist." },
            {
              k: "Cookies",
              v: "None until you sign in.",
              note: "Signing in to the demo sets lb_session, which keeps you signed in. The admin chat panel sets lb_chat, which remembers if the panel is open.",
            },
            { k: "Forms", v: "The forms under Start, Contact and News save what you type to this concept’s own database.", note: "Nothing reaches Love Burn, and no email is sent. The report and feedback forms save nothing." },
            { k: "Fonts", v: "Served from this site.", note: "No font is loaded from another company." },
            { k: "Search engines", v: "Told to stay out.", note: "Every page is marked noindex." },
          ],
        },
      ],
    },
    {
      id: "hosting",
      title: "Where it runs",
      blocks: [
        {
          t: "p",
          text: "The site is hosted on Vercel. Like any web host, Vercel keeps standard request logs, such as the time of a request and the address it came from. We do not add anything to them.",
        },
      ],
    },
    {
      id: "links-out",
      title: "When you leave this site",
      blocks: [
        {
          t: "p",
          text: "Anything real happens somewhere else, and a link marked with an arrow takes you there. Once you leave, that site's own policy applies.",
        },
        {
          t: "list",
          items: [
            "The official Love Burn site, theloveburn.com",
            "TicketSpice, for tickets, parking passes and pumpouts",
            "PayPal, for donations",
            "Airtable, for Love Burn's request and feedback forms",
            "Google, for their forms, Drive folders and maps",
            "SignUp.com, for volunteer shifts",
          ],
        },
      ],
    },
    {
      id: "official",
      title: "Love Burn's own policy",
      blocks: [
        {
          t: "p",
          text: "The policy on the official site today, at [theloveburn.com/privacy_policy](https://theloveburn.com/privacy_policy), is a general template dated January 7, 2021. It was written for the old phone app, not for the website.",
        },
        {
          t: "unknown",
          text: "A real launch would need a real policy: what the ticket store, the forms and the mailing list collect, who sees it and how long it is kept. That is the org's to write, and it is an open question.",
        },
      ],
    },
  ],
  sources: [
    { label: "Love Burn app privacy policy, theloveburn.com/privacy_policy", url: "https://theloveburn.com/privacy_policy" },
    { label: "How this concept is built: design notes", url: "https://github.com/CJohnDesign/loveburn/blob/main/docs/DESIGN.md" },
  ],
  next: [
    { label: "Contact", href: "/contact" },
    { label: "Who runs Love Burn", href: "/about" },
  ],
};
