import type { PageDoc } from "@/lib/content";
import { SOURCES, event } from "@/lib/facts";

// Who runs Love Burn. Grammar: chaptered editorial.

export const page: PageDoc = {
  path: "/about",
  lede: "Meet the hearts behind the Love Burn. A volunteer-run event on Virginia Key since 2014.",
  headFacts: [
    { k: "Since", v: "2014" },
    { k: "Where", v: event.venue },
    { k: "Run by", v: "Volunteers" },
  ],
  hero: { name: "bay-lookout", alt: "Two people in hats looking out over the bay from the shore, one pointing across the water." },
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What it is",
      image: { name: "heart-sculpture", alt: "A tall faceted red heart sculpture lit from inside, against the sky at dusk." },
      blocks: [
        { t: "theirs", text: event.what, by: "Love Burn, home page" },
        { t: "theirs", text: `Our mission: ${event.mission}`, by: "Love Burn, home page" },
        {
          t: "p",
          text: [
            "Love Burn® is an annual beachfront camping event developed by Burners for Burners, hosted in South Florida. We welcome creators from the United States and the World to expand the limits of imagination through Interactive Art.",
            "This is NOT a festival. It is a community gathering of like-minded people. There are NO VENDORS, NO ANIMALS, NO WHINERS.",
          ],
        },
      ],
    },
    {
      id: "who",
      title: "The hearts behind it",
      blocks: [
        {
          t: "theirs",
          text: [
            "When we hear the term “The Org”, we wonder who you are talking about.",
            "Most of us volunteer for hundreds if not thousands of hours per year to make this event happen. If you see us at Love Burn, wave, offer a hug or give us a High 5!",
          ],
          by: "Meet The Hearts Behind The Love Burn",
        },
        { t: "p", text: "We Love You and all that you are, all that you bring and all that you can be." },
        {
          t: "p",
          text: "Meet the people behind the scenes who make it happen. In the chart's menu you can filter by name or sort by offering. Want to see the entire page? Scroll to the bottom right of the chart and click “Larger Version”.",
        },
        {
          t: "embed",
          title: "Meet The Org: the Love Burn leads chart",
          src: "https://airtable.com/embed/shrvRDugnDzc6bYmm?backgroundColor=blue&viewControls=on",
          open: "https://airtable.com/shrvRDugnDzc6bYmm",
          height: 720,
        },
      ],
    },
    {
      id: "spotlight",
      title: "Volunteer spotlight",
      fold: true,
      blocks: [
        { t: "p", text: "We love our Volunteers!!!! Without your efforts, the event would not grow. Woo hoo!!! Have someone you want to highlight?" },
        { t: "cta", items: [{ label: "Send us news and highlights", href: "/news", kind: "solid" }] },
        {
          t: "theirs",
          text: "We are so grateful to everyone (that means you) volunteering in so many ways for our team of Ops, Rangers, Medic, ESD, DPW, FAPS, DMV, FAST, Kitchen, Placement, Porto crew, LNT, Leave No Trace, Gate, Fire Perimeter and many more. We are NOT a festival. We are a community.",
          by: "Love Burn, home page",
        },
        { t: "cta", items: [{ label: "Volunteer", href: "/volunteer", kind: "outline" }] },
      ],
    },
    {
      id: "run",
      title: "How it is run",
      fold: true,
      blocks: [
        { t: "theirs", text: "Our team is made up of amazing volunteers who contribute before, during and after the event.", by: "Love Burn, home page" },
        {
          t: "facts",
          rows: [
            { k: "Founder", v: "Prosperity", note: "She signs the letter on [Where the money goes](/finances)." },
            { k: "Art Director", v: "Jack Trash", note: "He signs the [2027 theme](/theme)." },
            { k: "Trademark", v: "Love Burn is a registered trademark of The Love Burn, Inc." },
          ],
        },
        {
          t: "theirs",
          text: "You are welcome to attend or call in to our Update Meetings to learn more. The meetings are used to discuss art projects, costs, volunteer opportunities, principle education workshops, and upcoming events.",
          by: "Love Burn, finances page",
        },
      ],
    },
    {
      id: "status",
      title: "Love Burn and Burning Man",
      blocks: [
        { t: "p", text: "Love Burn is no longer affiliated in any way with Burning Man Project as of 2024." },
        { t: "p", text: "It is inspired by the 10 Principles of Burning Man, and added two of its own. See [Principles](/principles)." },
      ],
    },
  ],
  sources: [
    { label: "Love Burn home page", url: SOURCES.home },
    { label: "Meet The Hearts Behind The Love Burn", url: SOURCES.volunteerTeam },
    { label: "Finances page", url: SOURCES.finances },
    { label: "2027 theme", url: SOURCES.theme },
  ],
  next: [
    { label: "Where the money goes", href: "/finances" },
    { label: "History", href: "/history" },
  ],
};
