import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Survival guide. Grammar: chaptered editorial, ordered by time.
// Before you go, what to pack, at the gate, inside, leaving.
export const page: PageDoc = {
  path: "/guide",
  lede: "Four days of camping by the bay. Nothing is for sale but ice.",
  cta: { label: "Get tickets", href: "/tickets" },
  headFacts: [
    { k: "Gates open", v: "Thu, Feb 11, 10 AM ET" },
    { k: "Off site by", v: "Mon, Feb 15, 5 PM ET" },
    { k: "For sale", v: "Ice. Cash only" },
    { k: "Water", v: "1 gallon a day, each" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "first",
      title: "Read this if nothing else",
      image: { name: "fire-spinner", alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure." },
      blocks: [
        {
          t: "callout",
          title: "The short list",
          text: [
            "**Ticket, legal photo ID, signed waiver.** The names must match. No tickets at the gate.",
            "**Bring everything you need** for the whole stay: shelter, food, a gallon of water a day. Nothing is sold but ice, and ice is cash.",
            "**Every vehicle needs a pass.** If you sleep in it, it needs an RV pass.",
            "**No pets.** Service animals with paperwork only.",
            "**Bug spray and sunscreen.** Then more bug spray.",
            "**Ask first, always.** A hug, a photo, a costume, a climb on the art.",
            "**Take it all home.** There are no trash cans.",
          ],
        },
        {
          t: "theirs",
          text: "Please excuse (enjoy) any sarcasm. We are just trying to make this a little more fun.",
          by: "Love Burn, survival guide",
          href: SOURCES.survival,
        },
      ],
    },
    {
      id: "before",
      title: "Before you go",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Ask for the time off", text: "Thursday to Sunday, February 11 to 14, 2027. Leaving day is Monday." },
            {
              title: "Get your ticket and passes",
              text: "Ticket first, then a pass for your vehicle, then a child ticket for anyone under 18. See [Tickets](/tickets), [Parking, RVs and vans](/vehicles) and [Kids](/kids).",
            },
            {
              title: "Sign the waiver and print it",
              text: "The link comes by email after you buy. Pack the printed copy with your ID, and take a photo of both.",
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
              text: "Everyone is asked for 4 hours, for the event and not only for their own camp. See [Volunteer](/volunteer).",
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
          href: SOURCES.survival,
        },
      ],
    },
    {
      id: "pack",
      title: "Pack it",
      blocks: [
        {
          t: "p",
          text: "Their list is not exhaustive and neither is this one. Make your own, okay?",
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
          no: ["The little tent stakes. Their words: “not the little wussy ones”"],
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
          no: ["Plans to be naked outside zones 5, 6, 7 and 8. Everywhere else is clothing required"],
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
          no: ["Anything to sell. There is no vending of any kind", "The idea that you can buy food or drinks there"],
        },
        {
          t: "yesno",
          yesTitle: "Protection and hygiene: bring",
          yes: [
            "Bug repellent. Florida has serious mosquitoes, sand fleas and no-see-ums",
            "Itch relief cream, if you are sweet",
            "Sunscreen, goggles for dust, work gloves",
            "First-aid kit, vitamins, your medicine",
            "Toilet paper, baby wipes, paper towels",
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
            "A headlamp with spare batteries. It is dark and there are holes and people",
            "EL wire or LEDs on your outfit and your bike",
            "Blinky stuff (don't be a darkwad)",
            "A long, labeled, outdoor-rated extension cord",
            "Duct tape, a pocket knife, basic tools",
            "Plastic bins, to keep things dry in a likely rainstorm",
            "A battery tent fan and spare batteries",
            "A portable ashtray",
            "Little gifts for new friends",
          ],
          noTitle: "Leave at home",
          no: [
            "Pets of any kind. The venue does not allow animals",
            "A golf cart or art car that is not registered with the DMV",
            "A lithium scooter in your airline luggage. Most airlines will not take it",
          ],
        },
      ],
    },
    {
      id: "gate",
      title: "At the gate",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "General entry",
              v: "Thursday, February 11, 2027 at 10 AM Eastern.",
              note: "Early arrival must be approved ahead of time.",
            },
            {
              k: "Have in hand",
              v: "Your ticket, your legal photo ID and your signed waiver.",
              note: "The name on all three must match. There is no guest list.",
            },
            {
              k: "Kids",
              v: "Their own child ticket and an ID for the child.",
              note: "A copy of the birth certificate is preferred. A parent or legal guardian signs the child's waiver.",
            },
            {
              k: "Wristband",
              v: "Worn the whole time.",
              note: "If it breaks or goes missing, go to the Rangers right away. Sharing, gifting or selling a wristband gets you removed and banned.",
            },
          ],
        },
        {
          t: "p",
          text: "Where to point your GPS is on [Getting there](/getting-there).",
        },
        {
          t: "unknown",
          text: "Gate hours after Thursday morning have not been posted for 2027. The hours on the official site are from past years, so they are not repeated here.",
        },
      ],
    },
    {
      id: "inside",
      title: "Inside",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Clothing",
              v: "Only zones 5, 6, 7 and 8 are clothing optional.",
              note: "Everywhere else is clothing required. It is still a public park in a major city.",
            },
            {
              k: "Getting around",
              v: "Bring a bike.",
              note: "Decorated bikes, Onewheels, skates, scooters, mobility scooters and wheelchairs are welcome. There may be a bike share, but do not count on finding a bike. Anything that can pass 5 mph keeps to 5 mph.",
            },
            {
              k: "Power",
              v: "Limited, from generators around the event.",
              note: "Enough for phones and small devices, if you bring your own long cord. No RV hookups for power or water.",
            },
            { k: "Ice", v: "The one thing for sale. Cash, small bills." },
            {
              k: "Kids",
              v: "With a parent the whole time, and a midnight curfew each night.",
              note: "Family-friendly camps and areas only. See [Kids](/kids).",
            },
            {
              k: "Lost and found",
              v: "Quartermaster headquarters, in Zone 4.",
              note: "Found something? Take it to Quartermaster or hand it to a Ranger on duty.",
            },
            {
              k: "Need help",
              v: "Find a Ranger, or anyone with an event radio.",
              note: "See [Consent and conduct](/consent).",
            },
          ],
        },
        {
          t: "theirs",
          text: "You may happen upon raccoons, squirrels, mosquitoes, no-see-ums, crocodiles, birds, jellyfish and fish as you wander through the event. Try not to interact with any of these creatures. This is their home year round and we are the visitors.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: "Expect wind every day and rain at some point. Their name for it is Liquid Sunshine. Quiet hours and camp sound are on [Sound](/sound). Camps, events and maps are in the Dust app.",
        },
      ],
    },
    {
      id: "leaving",
      title: "Leaving",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Be off site by",
              v: "Monday, February 15, 2027 at 5 PM Eastern.",
              note: "You can hang out until sunset, but be packed and loaded by 5. Leaving later must be approved ahead of time.",
            },
            {
              k: "Your trash",
              v: "Goes home with you. All of it.",
              note: "There are no trash cans. See [Leave no trace](/leave-no-trace).",
            },
            {
              k: "Lost something",
              v: "Tell Quartermaster in Zone 4 on your way out.",
              note: "If it does not turn up, you fill out a lost and found form. Shipping it home is at your cost.",
            },
            { k: "Towed vehicles", v: "Go to D-Lot, with a towing fee." },
          ],
        },
        {
          t: "theirs",
          text: "Take nothing but memories. Leave nothing but gratitude.",
          by: "Love Burn, volunteer handbook",
          href: SOURCES.handbook,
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
