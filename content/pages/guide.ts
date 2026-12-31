import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const GUIDE_DOC =
  "https://docs.google.com/document/d/e/2PACX-1vSHDsMktDvZ_zXE_6rBkbWTmkLCISkBSVjL-jhmPF2bkGXGD9cyYotTB8I0j6WF1qen2Mka7vWr2FkE/pub";
const GPS_PIN = "https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJW3QVPLe12YgR0KU7s72boRI";

// Survival guide. Grammar: chaptered editorial, ordered by time.
// Before you go, what to pack, at the gate, inside, leaving.
export const page: PageDoc = {
  path: "/guide",
  lede: "Four days of camping by the bay. Nothing is for sale but ice.",
  cta: { label: "Get tickets", href: "/tickets" },
  headFacts: [
    { k: "When", v: "Feb 11-14, 2027" },
    { k: "Off site by", v: "Mon, Feb 15, 5 PM ET" },
    { k: "For sale", v: "Ice. Cash only" },
    { k: "Water", v: "1 gallon a day, each" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "watch",
      title: "The survival show",
      fold: false,
      blocks: [
        {
          t: "show",
          // To add a video: put <file>.mp4 and <file>.webp in public/videos/guide, then add a line here.
          acts: [
            { file: "ticket-id", title: "Have your ticket and ID ready", seconds: 55, takeaway: "Have your ticket QR code, photo ID and vehicle pass in hand before you reach the gate.", more: { label: "Tickets", href: "/tickets" } },
            { file: "what-is-love-burn", title: "What exactly is Love Burn?", seconds: 54, takeaway: "Everything here is made by the people who come. You are part of the show, not the audience.", more: { label: "New here?", href: "/new-here" } },
            { file: "what-to-bring", title: "What should I bring?", seconds: 78, takeaway: "Bring your own food, water, shelter and light for the whole stay. Gifts are not your meal plan. The full packing list is on this page." },
            { file: "self-reliance", title: "Radical self-reliance", seconds: 56, takeaway: "Bring your own cup, and everything else you need. To drink alcohol you must be 21 or over, with ID.", more: { label: "The principles", href: "/principles" } },
            { file: "participate", title: "What do you mean, participate?", seconds: 66, takeaway: "You do not need to be an artist. Help a neighbor, take a shift, teach someone something.", more: { label: "Ways to take part", href: "/participate" } },
            { file: "clothing", title: "Clothing required", seconds: 25, takeaway: "Only zones 5, 6, 7 and 8 are clothing optional. Cover up everywhere else." },
            { file: "consent", title: "Consent", seconds: 27, takeaway: "Ask before you touch anyone or take their photo. If it is not a \"hell yes\", it is a no.", more: { label: "Consent and conduct", href: "/consent" } },
            { file: "sanctuary", title: "Feeling a bit lost? Visit Sanctuary", seconds: 62, takeaway: "At Sanctuary, people listen to you and help you find your tent and your friends." },
            { file: "leave-no-trace", title: "Leave no trace", seconds: 61, takeaway: "Pack it in, pack it out. Everything you bring goes home with you.", more: { label: "Leave no trace", href: "/leave-no-trace" } },
            { file: "moop", title: "Clean up MOOP", seconds: 69, takeaway: "MOOP is matter out of place. Pick it up, and do not feed the animals.", more: { label: "Leave no trace", href: "/leave-no-trace" } },
          ],
        },
      ],
    },
    {
      id: "first",
      fold: false,
      title: "Read this if nothing else",
      image: { name: "fire-spinner", alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure." },
      blocks: [
        {
          t: "callout",
          title: "The short list",
          text: [
            "**Ticket, legal photo ID, waiver signed online.** The names must match. No tickets at the gate.",
            "**Bring everything you need** for the whole stay: shelter, food, a gallon of water a day. Nothing is sold but ice, and ice is cash.",
            "**Every vehicle needs a pass.** If you sleep in it, it needs an RV pass.",
            "**No pets.** Service animals with paperwork only.",
            "**Bug spray and sunscreen.** Then more bug spray.",
            "**Ask first, always.** A hug, a photo, a costume, a climb on the art.",
            "**Take it all home.** There are no trash cans.",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Review the survival guide (Google Doc)", href: GUIDE_DOC, kind: "solid" },
            { label: "Volunteer", href: "/volunteer", kind: "outline" },
          ],
        },
        {
          t: "theirs",
          text: "Please excuse (enjoy) any sarcasm. We are just trying to make this a little more fun.",
          by: "Love Burn, survival guide",
        },
      ],
    },
    {
      id: "video",
      title: "Watch: Love Burner Survival Guide",
      fold: true,
      blocks: [{ t: "videos", items: [{ id: "Tpotg8u-wrA", title: "Love Burner Survival Guide" }] }],
    },
    {
      id: "before",
      title: "Before you go",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Ask for the time off", text: "Thursday to Sunday, February 11 to 14, 2027, at Virginia Key Beaches in Miami. Directions and the site map are on [Map](/map)." },
            {
              title: "Get your ticket and passes",
              text: "Ticket first, then a pass for your vehicle, then a child ticket for anyone under 18. See [Tickets](/tickets), [Parking, RVs and vans](/vehicles) and [Kids](/kids).",
            },
            {
              title: "Sign the waiver online",
              text: "Yes, really. Someone always forgets. The link to your [waiver](/waiver) comes by email from **loveburn@ticketspice.com** after you buy your ticket. Questions? Email [tickets@theloveburn.com](mailto:tickets@theloveburn.com).",
            },
            {
              title: "Check the name on your ticket",
              text: "The ticket bar code should match your name and ID. If it does not, fix it on the ticket site before the event.",
            },
            {
              title: "Label everything",
              text: "Bikes, cameras, backpacks, jackets, power cords, phones. Name, phone number, email, and your camp if you have one.",
            },
            {
              title: "Pick a volunteer shift",
              text: "This event only happens because YOU volunteer for the actual event, not just your camp. Everyone is asked for 4 hours. See [Volunteer](/volunteer).",
            },
            {
              title: "Read the FAQ",
              text: "Pretty please, before you email, text, post or call. Thanks and distant hugs. See [FAQ](/faq).",
            },
          ],
        },
        {
          t: "theirs",
          text: [
            "Actually take a picture of your ID and make it your phone Lock Screen (you'd be surprised how many phones we find that we could not return - we do not want your stuff).",
            "We don't want your stuff. You want your stuff.",
          ],
          by: "Love Burn, survival guide",
        },
      ],
    },
    {
      id: "pack",
      fold: true,
      title: "Pack it",
      blocks: [
        {
          t: "p",
          text: "This list is in no way exhaustive. And some other stuff, but we can't think of it right now. You make your list, okay?",
        },
        {
          t: "yesno",
          yesTitle: "Sleep: bring",
          yes: [
            "Something to sleep in: tent, camper or RV",
            "Shade structure for your group, and a tarp",
            "Full-size tent stakes like rebar, and a mallet. Strong winds are common every day",
            "Bedding: pad or cot, pillows, blankets or a sleeping bag. Seriously",
            "Extra sheets in a sealed plastic bag, in case the tent gets soaked",
            "Camp chairs",
            "Earplugs and a sleep mask",
          ],
          noTitle: "Leave at home",
          no: ["The little wussy tent stakes. Bring the giant 9-inch nails with green plastic tabs"],
        },
        {
          t: "yesno",
          yesTitle: "Cover up: bring",
          yes: [
            "Costumes: the theme, your camp's, or anything fun",
            "More clean underwear and socks than you think, in a zip bag",
            "Swimwear, for wading in the ocean",
            "A warm coat with your name in it",
            "A rain poncho or jacket",
            "Hats and extra sunglasses",
          ],
          noTitle: "Leave at home",
          no: ["Plans to be naked outside zones 5, 6, 7 and 8. Everywhere else is clothing required", "Public intercourse. Your tent or private camp areas only, please"],
        },
        {
          t: "yesno",
          yesTitle: "Feed and hydrate: bring",
          yes: [
            "Water: 1 gallon per person per day",
            "Shelf-stable food, and a cooler",
            "Electrolytes. Your hydration is your job",
            "Reusable cups, a plate, a bowl, utensils",
            "Can opener and bottle opener",
            "A water bottle that clips to you",
            "Cash for ice, in small bills",
          ],
          noTitle: "Leave at home",
          no: ["Anything to sell. There are NO VENDORS"],
        },
        {
          t: "yesno",
          yesTitle: "Protection and hygiene: bring",
          yes: [
            "Bug repellent. Florida has serious mosquitoes, sand fleas and no-see-ums",
            "Itch relief cream, if you are sweet",
            "Sunscreen, goggles for dust, work gloves",
            "First-aid kit, vitamins and your medicine (we are not your mom or doctor)",
            "Condoms, lube and whatever you hope to need",
            "Toilet paper, baby wipes, paper towels, handkerchiefs and washcloths",
            "A soapy sponge in a zip bag for dishes",
            "Trash bags and recycling bags",
            "Extra towels. Always bring a towel",
            "Toothbrush and hairbrush, if you have teeth and hair",
          ],
          noTitle: "Leave at home",
          no: ["The habit of flushing wipes. They back up the whole septic system"],
        },
        {
          t: "yesno",
          yesTitle: "Light and everything else: bring",
          yes: [
            "A headlamp with spare batteries. Don't step in a hole or on a person. Quartermaster has headlight batteries",
            "EL wire or LEDs on your outfit and your bike",
            "Blinky stuff (don't be a darkwad)",
            "A long, labeled, outdoor-rated extension cord",
            "Duct tape, a pocket knife or scissors, basic tools, lighters",
            "A parasol or umbrella: fashion and portable shade",
            "Plastic bins, to keep things dry in a likely rainstorm",
            "A battery tent fan and spare batteries",
            "A portable ashtray",
            "Little gifts for new friends",
          ],
          noTitle: "Leave at home",
          no: [
            "Pets of any kind. The venue does not allow animals",
            "A golf cart or art car that is not registered in advance with the [DMV](/mutant-vehicles)",
            "A lithium scooter in your airline luggage. Most airlines will not take it",
          ],
        },
      ],
    },
    {
      id: "gate",
      fold: true,
      title: "At the gate",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Set your GPS",
              v: `Pending a new update, the Check In area: [Arthur Lamb Road, Miami, FL 33149](${GPS_PIN}).`,
              note: "United States, in case you get lost.",
            },
            {
              k: "Hours",
              v: "Gate, placement, shuttle and wristband check-in hours are on [Dates and schedule](/schedule).",
              note: "Subject to change at any time.",
            },
            {
              k: "Have in hand",
              v: "Your ticket and your legal photo ID, with your waiver already signed online.",
              note: "The ticket bar code should match your name and ID.",
            },
            {
              k: "Kids",
              v: "Their own ticket and a legal ID for the child.",
              note: "A copy of the birth certificate is preferred, showing you as parent or legal guardian.",
            },
            {
              k: "Wristband",
              v: "Worn the whole time.",
              note: "If it breaks or goes missing, go to the Rangers right away. Gifting, sharing, selling or stealing wristbands gets you removed and banned.",
            },
          ],
        },
      ],
    },
    {
      id: "inside",
      fold: true,
      title: "Inside",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Clothing",
              v: "Only zones 5, 6, 7 and 8 are clothing optional.",
              note: "Everywhere else is clothing required. We are still in a public park in a major city. Cover yourself.",
            },
            {
              k: "Getting around",
              v: "Bring a bike.",
              note: "Decorated bikes, one wheels, roller skates, skateboards, mobility scooters and wheelchairs are welcome. There may be a bike share, but don't expect to find a bike. Consider a foot-powered scooter.",
            },
            { k: "Ice", v: "The one thing for sale. CASH for ICE, small bills please!", note: "Ice orders on the ticket site are marked “opening soon”." },
            {
              k: "Kids",
              v: "With you during the entire event. Practice Responsible Parenting.",
              note: "Find friends in advance to share the parenting duties. See [Kids](/kids).",
            },
            {
              k: "Lost and found",
              v: "Quartermaster headquarters, in Zone 4.",
              note: "Found something? Take it to Quartermaster or hand it to a Ranger on duty. Theme camps: give found items to Quartermaster or the Lost and Found team member doing pickups.",
            },
            {
              k: "Masks and PPE",
              v: "Decorative masks, safety masks, gloves and hand sanitizer are welcome.",
              note: "The event follows CDC, State and City guidelines for large outdoor gatherings at the time of the event.",
            },
          ],
        },
        {
          t: "theirs",
          text: "You may happen upon raccoons, squirrels, mosquitoes, no-see-ums, crocodiles, birds, jellyfish and fish as you wander through the event. Try not to interact with any of these creatures. This is their home year round and we are the visitors.",
          by: "Love Burn, ticket questions",
        },
        {
          t: "p",
          text: "Strong winds are common daily, and a rainstorm is likely. This is Florida, enjoy some Liquid Sunshine.",
        },
      ],
    },
    {
      id: "leaving",
      fold: true,
      title: "Leaving",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Exodus",
              v: "Hours are on [Dates and schedule](/schedule).",
            },
            {
              k: "Your trash",
              v: "Goes home with you. All of it.",
              note: "See [Leave no trace](/leave-no-trace).",
            },
            {
              k: "Lost something",
              v: "Tell Quartermaster in Zone 4 on your way out.",
              note: "If it does not turn up, you fill out a lost and found form. Unclaimed items are held by a volunteer for a reasonable amount of time. Shipping it home is at your cost.",
            },
            { k: "Towed vehicles", v: "Go to D-Lot, with a towing fee." },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Code of conduct, ticket policy", url: SOURCES.consent },
    { label: "Contact page, event dates", url: SOURCES.contact },
    { label: "Love Burn DMV", url: SOURCES.dmv },
    { label: "Volunteer handbook", url: SOURCES.handbook },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "FAQ", href: "/faq" },
  ],
};
