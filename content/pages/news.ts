import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const LC = "https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/";
// Starlogs 5 to 8 are linked on their page at beta.services.msgsndr.com, which returned 502 on December 7, 2026. The same letters load from this host.
const MS = LC;

// News. Grammar: chaptered editorial. Updates in date order, the sign up,
// the last newsletters they published, and how to send news in.
export const page: PageDoc = {
  path: "/news",
  lede: "What has changed for 2027, in date order. Then the newsletter, the old Starlogs, and how to send in your own news.",
  grammar: "editorial",
  sections: [
    {
      id: "updates",
      title: "2027 so far",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Dec 1, 2026", v: "Early Bird tickets ended. The OMG round is on sale.", note: "See [Tickets](/tickets)." },
            { k: "October 2026", v: "Directed Theme Camp codes went out to camp organizers.", note: "Based on the applications received." },
            { k: "October 2026", v: "Mutant vehicle applications opened.", note: "They close January 11, 2027. See [Mutant vehicles](/mutant-vehicles)." },
            { k: "Sep 30, 2026", v: "Theme camp registration closed.", note: "Updates only from here. See [Run a theme camp](/camps/organize)." },
            { k: "Sep 15, 2026", v: "Final deadline for art proposals.", note: "429+ proposals came in. See [Art grants](/art-grants)." },
            { k: "Jul 31, 2026", v: "Early deadline for art proposals." },
          ],
        },
        { t: "p", text: "What is still ahead is on [Dates and schedule](/schedule)." },
      ],
    },
    {
      id: "signup",
      title: "Get the updates",
      blocks: [
        {
          t: "theirs",
          text: "Newsletters are Old School. Video is the new everything star.",
          by: "Love Burn, newsletters page",
          href: SOURCES.newsletters,
        },
        {
          t: "p",
          text: `Today their newsletters page sends you to [Instagram](${SOURCES.instagram}) for the latest, and has a contact form that adds you to the updates list. On a rebuilt site, the sign up would live here.`,
        },
        {
          t: "form",
          id: "news",
          fields: [
            { name: "first", label: "First name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
          ],
          submit: "Sign me up",
          done: `You are not on any list. To get real updates today, use the contact form on [their newsletters page](${SOURCES.newsletters}) or follow [@theloveburn on Instagram](${SOURCES.instagram}).`,
        },
      ],
    },
    {
      id: "starlogs",
      title: "The last newsletters: the 2024 Starlogs",
      blocks: [
        {
          t: "p",
          text: "The newest newsletters on their site are nine “Starlogs” sent before Love Burn 2024. They are still a good read.",
        },
        {
          t: "facts",
          rows: [
            { k: "Sep 23, 2023", v: `[Starlog 1: Who What When Where How Why](${LC}64c2c72bdcc05e2a1f7d18e0)` },
            { k: "Sep 30, 2023", v: `[Starlog 2: Deadlines & Registration Links](${LC}64c2f7860d2f567e77dcf672)` },
            { k: "Oct 6, 2023", v: `[Starlog 3: Tickets & Principles](${LC}64c2a15c8cb5de21d12a7019)` },
            { k: "Oct 12, 2023", v: `[Starlog 4: Who's Coming?](${LC}64c2d928dcc05e163d7d218c)` },
            { k: "Oct 19, 2023", v: `[Starlog 5: Volunteers are Sexy](${MS}64c2ed7625516e0ecf5fef57)` },
            { k: "Oct 26, 2023", v: `[Starlog 6: What is a Burn?](${MS}64c403f45395f37b89fc071b)` },
            { k: "Nov 2, 2023", v: `[Starlog 7: Theme Camps](${MS}64c537a45395f37187fc3104)` },
            { k: "Nov 8, 2023", v: `[Starlog 8: Survival Guide](${MS}64c5473a1ebb2d72351152b8)` },
            { k: "Nov 17, 2023", v: "Starlog 9: Survival Guide", note: "On their page this one opens the same link as Starlog 8." },
          ],
        },
        { t: "unknown", text: "No newsletter for 2025, 2026 or 2027 is on their site. Their page was last marked “Updated 10/13/2025”." },
      ],
    },
    {
      id: "submit",
      title: "Send us your news",
      blocks: [
        {
          t: "p",
          text: "Art highlights, weddings, events, a volunteer who deserves a spotlight. Their words: “Have someone you want to highlight? Submit their info here.”",
        },
        {
          t: "cta",
          items: [{ label: "Submit news on the official site", href: "https://theloveburn.com/newsletter-submissions" }],
          note: "This opens theloveburn.com. Nothing is collected on this concept site.",
        },
      ],
    },
    {
      id: "watch",
      title: "Watch instead",
      blocks: [
        {
          t: "p",
          text: `After movies and daily recaps are on the [Love Burn YouTube channel](${SOURCES.youtube}). Logos and the video archive are on [Logos, graphics and video](/media).`,
        },
      ],
    },
  ],
  sources: [
    { label: "Newsletters, theloveburn.com/newsletters", url: SOURCES.newsletters },
    { label: "Ticket questions (round dates)", url: SOURCES.ticketQuestions },
    { label: "Theme camp info (registration closed, codes released)", url: SOURCES.camps },
    { label: "Love Burn DMV (application window)", url: SOURCES.dmv },
    { label: "Theme page (art proposal deadlines on the poster)", url: SOURCES.theme },
    { label: "Meet the hearts behind Love Burn (volunteer spotlight)", url: SOURCES.volunteerTeam },
  ],
  next: [
    { label: "Dates and schedule", href: "/schedule" },
    { label: "Contact", href: "/contact" },
  ],
};
