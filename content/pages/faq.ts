import type { PageDoc } from "@/lib/content";
import { SOURCES, ticket } from "@/lib/facts";

// FAQ. Grammar: chaptered editorial. Real questions, short answers,
// each pointing to the page with the full story.
export const page: PageDoc = {
  path: "/faq",
  lede: "Short answers to the questions people ask most. Each one points to the page with the rest. Please read these before you email, text, post or call.",
  grammar: "editorial",
  sections: [
    {
      id: "tickets",
      title: "Tickets",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I buy a ticket at the gate?",
              a: "No. No tickets are sold at the gate, ever. Buy ahead on the official ticket site. Start at [Tickets](/tickets).",
            },
            {
              q: "What does a ticket cost right now?",
              a: `The ${ticket.round} adult ticket is ${ticket.price} (${ticket.breakdown}), and sales tax is added at checkout. That was the price on ${ticket.readOn}. It does not include parking.`,
            },
            {
              q: "Can I get a refund?",
              a: "No. There are no refunds on tickets or parking passes. If the event does not happen for any reason, your ticket moves to the future event.",
            },
            {
              q: "Can I transfer my ticket?",
              a: [
                "Yes, up to 7 days before the event, and only through the official ticket site. The link is on your ticket receipt.",
                "You get the ticket price back, not the fees or tax. Do not sell to strangers or post your bar code. See [Tickets](/tickets).",
              ],
            },
            {
              q: "Can I volunteer for a free ticket?",
              a: "Not for this year. Everyone buys a ticket and everyone is asked to volunteer 4 hours. Give 20 hours and next year's ticket is discounted. Give 28 and it is free. See [Volunteer](/volunteer).",
            },
            {
              q: "Is there a low income ticket?",
              a: "Yes. Discount tickets come with at least 8 volunteer hours. Requests are taken from August to October. See [Low income tickets](/tickets/low-income).",
            },
            {
              q: "What is a DTC?",
              a: "A Directed Theme Camp code. Camp organizers get them by email and pass them to campmates. One code buys one entry ticket. Parking is separate.",
            },
            {
              q: "What do I need at check-in?",
              a: "Your ticket, a legal photo ID and your signed waiver. The names must match. There is no guest list.",
            },
          ],
        },
      ],
    },
    {
      id: "camping",
      title: "Camping",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Where do I sleep?",
              a: "In what you bring. A ticket is a weekend camping pass for one person, and tents are the default. Sleeping in a vehicle needs an RV pass.",
            },
            {
              q: "Do I need to be in a theme camp?",
              a: `No. Open Camping is there for people without a camp. If you want one, their answer is to ask in the [Love Burn Facebook group](${SOURCES.facebookGroup}).`,
            },
            {
              q: "Is there food or drink for sale?",
              a: "No. There are no vendors. Bring all the food and water you need, about 1 gallon of water per person per day. The only thing sold is ice, for cash.",
            },
            {
              q: "Is there power?",
              a: "A little. Generators around the event give enough for phones and small devices, if you bring a long, labeled, outdoor extension cord. There are no RV hookups.",
            },
            {
              q: "What about bugs and weather?",
              a: "Serious mosquitoes, sand fleas and no-see-ums. Wind every day. Rain is likely. Pack bug spray, real tent stakes and a poncho. The full list is in the [Survival guide](/guide).",
            },
            {
              q: "Where do I throw away trash?",
              a: "You don't. There are no trash cans. Bring bags and take everything home. See [Leave no trace](/leave-no-trace).",
            },
          ],
        },
      ],
    },
    {
      id: "kids",
      title: "Kids",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I bring my kids?",
              a: "Yes, with an approved child ticket for each one. Nobody under 18 comes in on an adult ticket. Buy your own ticket first, then request theirs. See [Kids](/kids).",
            },
            {
              q: "What does a child ticket cost?",
              a: "$50 for children under 13 and $100 for teens 14 to 17. Prices double after January 1.",
            },
            {
              q: "What are the rules for minors?",
              a: "A parent or legal guardian stays with the child the whole time. There is a midnight curfew each night, and kids go only to family-friendly camps and areas. Bring ID for the child. A copy of the birth certificate is preferred.",
            },
          ],
        },
        {
          t: "unknown",
          text: "Their form gives a price for under 13 and for 14 to 17. It does not say what a 13-year-old pays.",
        },
      ],
    },
    {
      id: "vehicles",
      title: "Vehicles",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Do I need a parking pass?",
              a: "Yes. Every vehicle needs one. A car pass is $165.64 with fees ($150.00 + $15.64), before sales tax, and it is for parking only.",
            },
            {
              q: "When does parking go up?",
              a: "In early January. Their ticket questions page says Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1. Buy before January 1 to be safe.",
            },
            {
              q: "Can I sleep in my car or van?",
              a: "Only with an RV pass, even in a regular-sized vehicle. You apply for it. See [Parking, RVs and vans](/vehicles).",
            },
            {
              q: "What counts as an RV?",
              a: "Anything longer than a standard car, SUV, minivan or pickup. That includes moving vans, trailers behind a car or truck, and 18-wheelers.",
            },
            {
              q: "Are there RV hookups?",
              a: "No hookups and no power for RVs. Come self-sufficient. Pumpouts can be ordered ahead.",
            },
            {
              q: "Can I bring a golf cart or an art car?",
              a: "Only if it is decorated and registered with the Love Burn DMV by January 11, 2027. There is no registration on site, and unregistered vehicles are impounded. See [Mutant vehicles](/mutant-vehicles).",
            },
            {
              q: "Do bikes need anything?",
              a: "No tag. Bring one, light it up and lock it. Keep to 5 mph on anything faster.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      title: "Rules",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I bring my dog?",
              a: "No. The venue does not allow animals. The only exception is a service animal with proper paperwork, and a fee may apply.",
            },
            {
              q: "Can I sell things, or get paid to perform?",
              a: "No. There is no vending and no commerce of any kind. Anyone caught selling is asked to leave. Workshops, music and classes are gifts.",
            },
            {
              q: "Is it clothing optional?",
              a: "Only in zones 5, 6, 7 and 8. Everywhere else is clothing required. It is a public park in a major city.",
            },
            {
              q: "Can I take photos of people?",
              a: "Ask first. And consent to take a picture is not consent to post it. See [Consent and conduct](/consent).",
            },
            {
              q: "Is this a festival?",
              a: "No, and they would like you to stop calling it that. Call it a burn, an event or a community gathering. You do not attend. You participate.",
            },
            {
              q: "Is Love Burn part of Burning Man?",
              a: "No. Love Burn is independent and is not affiliated with Burning Man Project. It is inspired by the 10 Principles. See [Principles](/principles).",
            },
            {
              q: "What if I lose something?",
              a: "Lost and found is at Quartermaster headquarters in Zone 4. Label everything before you pack it.",
            },
          ],
        },
      ],
    },
    {
      id: "getting-there",
      title: "Getting there",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Where is it?",
              a: "Historic Virginia Key Beach Park, on Virginia Key in Miami. The check-in address is on [Getting there](/getting-there), and Love Burn marks it as pending an update.",
            },
            {
              q: "When can I arrive?",
              a: "General entry begins Thursday, February 11, 2027 at 10 AM Eastern. Arriving earlier must be approved ahead of time.",
            },
            {
              q: "When do I have to leave?",
              a: "Everyone is off site by Monday, February 15, 2027 at 5 PM Eastern.",
            },
            {
              q: "How far is the airport?",
              a: "Miami is 14 miles away and Fort Lauderdale is 30. There is no airport shuttle. Ask a friend or take an Uber or Lyft.",
            },
            {
              q: "Is there a shuttle from parking?",
              a: "Not announced for 2027. The shuttle map is listed as coming soon.",
            },
          ],
        },
      ],
    },
    {
      id: "still-stuck",
      title: "Still stuck?",
      blocks: [
        {
          t: "contacts",
          items: [
            {
              who: "Ticket team",
              email: "tickets@theloveburn.com",
              note: "Answered on work days from 11 AM to 11 PM Eastern.",
            },
            { who: "General questions", email: "volunteers@theloveburn.com" },
          ],
        },
        {
          t: "p",
          text: "Please do not ask event questions on social media. The social team does not have ticket or RV info. More addresses are on [Contact](/contact).",
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Code of conduct, ticket policy", url: SOURCES.consent },
    { label: "Child tickets", url: SOURCES.children },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "Love Burn DMV", url: SOURCES.dmv },
    { label: "Links to everything", url: SOURCES.links },
    { label: "Volunteer handbook", url: SOURCES.handbook },
  ],
  next: [
    { label: "Survival guide", href: "/guide" },
    { label: "Contact", href: "/contact" },
  ],
};
