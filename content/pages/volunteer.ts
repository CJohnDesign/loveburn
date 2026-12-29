import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const SIGNUP = "https://signup.com/group/41483544022";
const ESD_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSfwsRWHr-gARUnRSFpf_9M4H1ip3S-J1NlR997qDRwxsxiSTw/viewform?usp=send_form";
const HANDBOOK = "https://drive.google.com/file/d/1P3_-HH-SxEIuaMP_w3bfo0CDAnOjk4Kw/view?usp=sharing";

// Volunteer. The state, then the action. Every button goes where theirs goes.
export const page: PageDoc = {
  path: "/volunteer",
  lede: "We love volunteers! Shifts are open for ticket holders. Everyone is asked for at least 4 hours.",
  hero: { name: "volunteer-crew", alt: "Seven volunteers standing and sitting on a blue telehandler in the sun, pointing and laughing." },
  cta: { label: "Volunteer sign up", href: SIGNUP },
  chip: { label: "Open now", kind: "open" },
  headFacts: [
    { k: "The ask", v: "1 shift, 4 hours" },
    { k: "You need", v: "A ticket first" },
    { k: "Questions", v: "volunteers@theloveburn.com" },
  ],
  gallery: {"title": "The build", "kicker": "Heavy lifting", "items": [{"name": "build-domes", "alt": "A telehandler parked on the sand beside geodesic domes going up in daylight.", "caption": "Domes going up, a still from the Love Burn video."}, {"name": "excavator-lights", "alt": "An excavator wrapped in string lights at night.", "caption": "Heavy equipment, dressed for the night."}]},
  grammar: "bands",
  sections: [
    {
      id: "signup",
      title: "Three steps to a shift",
      band: "paper",
      image: { name: "volunteer-night", alt: "Five volunteers on a utility cart at night. One makes a heart with her hands." },
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Register",
              text: `Go to the [Volunteer SignUp page](${SIGNUP}). The teams you select decide which schedules you can see.`,
            },
            {
              title: "Get your personal link by email",
              text: "Once your application is processed, an email from SHIFTHAPPENS (search for info@shifthappensvolunteers.com) carries your personal volunteer portal link. Use that link, and only that link, to edit your schedule.",
            },
            {
              title: "Pick your shifts",
              text: "Browse the schedules for your teams. Want more? Add more teams, and hit Submit Request. Only pick shifts you can physically do, and avoid overlaps.",
            },
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Volunteer sign up: open now", href: SIGNUP, kind: "solid" },
            { label: "Volunteer handbook", href: HANDBOOK, kind: "outline" },
            { label: "Ticket info", href: "/tickets", kind: "outline" },
          ],
          note: `Must have a ticket before selecting volunteer shifts. Your ticket number starts with 01H. [Download the instructions](/files/volunteer-signup-instructions.jpg) and share them with your theme camp.`,
        },
        {
          t: "callout",
          title: "Can't find the email?",
          text: `Message [volunteers@theloveburn.com](mailto:volunteers@theloveburn.com) and they will happily resend your link. More [questions](https://drive.google.com/file/d/13Kl4xLchmX47i6QT4zXoG_0lA7ptCMxc/view?usp=sharing)?`,
        },
      ],
    },
    {
      id: "why",
      title: "Why everyone gives 4 hours",
      band: "night",
      image: { name: "volunteer-lnt", alt: "Four volunteers in a golf cart on a sunny day, under a Love Burn sign with a pink heart." },
      blocks: [
        {
          t: "theirs",
          text: "Seriously, this event only happens because YOU VOLUNTEER for the actual event (not just your camp).",
          by: "Love Burn, survival guide",
        },
        { t: "ladder" },
        {
          t: "p",
          text: "Everyone still buys a ticket. Please do NOT ask for a free volunteer ticket. Earn one for next year. The [Volunteer handbook](/volunteer/handbook) has the rest.",
        },
      ],
    },
    {
      id: "medical",
      title: "ESD and medical volunteers only",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "ESD and medical volunteers sign up on a separate form. The first button is marked “Coming Soon”.",
        },
        {
          t: "cta",
          items: [
            { label: "ESD and medical volunteers only (coming soon)", href: ESD_FORM, kind: "outline" },
            { label: "ESD and medical volunteers only", href: "https://forms.gle/rw3mFteDeaUq97so8", kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "interest",
      title: "Volunteer form",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "embed",
          title: "Love Burn volunteer form",
          src: "https://airtable.com/embed/app295LFBgSXYdxuQ/pagq09hpV66wRQKuc/form",
          open: "https://airtable.com/app295LFBgSXYdxuQ/pagq09hpV66wRQKuc/form",
          height: 720,
        },
      ],
    },
    {
      id: "leads",
      title: "Meet the hearts behind Love Burn",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Want to see all the volunteer leads? Scroll to the bottom right of this chart and click “Larger Version”. More on [Who runs Love Burn](/about).",
        },
        {
          t: "embed",
          title: "Love Burn volunteer leads chart",
          src: "https://airtable.com/embed/shrvRDugnDzc6bYmm?backgroundColor=blue",
          open: "https://airtable.com/shrvRDugnDzc6bYmm",
          height: 560,
        },
      ],
    },
    {
      id: "video",
      title: "Watch: Love Burn after movie 2023",
      band: "night",
      fold: true,
      blocks: [{ t: "videos", items: [{ id: "6ETquq0kips", title: "Love Burn Aftermovie 2023" }] }],
    },
    {
      id: "ticket",
      title: "Ticket in hand",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "EVERYONE MUST HAVE A TICKET IN HAND TO ENTER EVENT. NO TICKETS SOLD AT EVENT. Tickets must be acquired before the event. No sales at the gate. See [Tickets](/tickets).",
        },
      ],
    },
  ],
  sources: [
    { label: "Volunteer page", url: SOURCES.volunteer },
    { label: "Volunteer sign up", url: SOURCES.signup },
    { label: "Volunteer handbook (PDF)", url: SOURCES.handbook },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Code of conduct page, ticket policy", url: SOURCES.consent },
  ],
  next: [
    { label: "Volunteer handbook", href: "/volunteer/handbook" },
    { label: "Take part", href: "/participate" },
  ],
};
