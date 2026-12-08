import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Where the money goes. Grammar: chaptered editorial with numbers.
// Every word and figure is from their Full Disclosure page or a report PDF it links.
// The PDFs are copies of their files (lib/files.json).
const F = "/files/finances-";

export const page: PageDoc = {
  path: "/finances",
  lede: "Full disclosure. A financial report for every Love Burn since 2014.",
  grammar: "editorial",
  essentials: ["1,584+ art proposals", "1,000 projects granted", "Every year's report, 2014 on"],
  sections: [
    {
      id: "letter",
      title: "Full disclosure",
      blocks: [
        {
          t: "theirs",
          text: [
            "Hello Love Burners,",
            "Thank you for making every Love Burn event an extraordinary experience for all who participate. We look forward to creating even more magic in the coming years.",
            "We are proud to be fully transparent with our finances, which you can review here for every year. As you will see, Love Burn is dedicated to fostering, sharing, and celebrating Interactive Art in all its forms.",
            "In addition to providing Art Grants, we provide artists with additional support including propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor. Our commitment to transparency reflects our dedication to making art and creativity the heart of the event.",
            "The ticket funds are used to create a great community camping event. These funds provide participants like you that travel from nearby and around the world with power, trash services, a beautiful venue, parking, convenience to 2 nearby airports, security, fire teams, medical support, bathrooms, showers, memorable shwag, and countless other services that make the event not only possible but enjoyable.",
            "We invite you to continue co-creating this magical event with us, year after year, and for decades to come.",
            "With Unconditional Love,",
          ],
          by: "Prosperity, Founder of Love Burn",
        },
        {
          t: "p",
          text: "Love Burn's Mission is to grow a happy, prosperous community that encourages small to large-scale interactive art.",
        },
      ],
    },
    {
      id: "reports",
      title: "Financial reports",
      fold: false,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "2026", v: `[2026 Event Finances PDF](${F}2024.pdf)`, note: "1 event, held in February (weekend camping). This link opens the 2024 file." },
            { k: "2025", v: `[2025 Event Finances PDF](${F}2023.pdf)`, note: "1 event, held in February (weekend camping). This link opens the 2023 file." },
            { k: "2024", v: `[2024 Event Finances PDF](${F}2024.pdf)`, note: "1 event, held in February (weekend camping)." },
            { k: "2023", v: `[2023 Event Finances PDF](${F}2023.pdf)`, note: "1 event, held in February (weekend camping)." },
            { k: "2022", v: `[2022 Event Finances PDF](${F}2022.pdf)`, note: "1 event, held in February (weekend camping)." },
            { k: "2021", v: "No Event Occurred in 2021 due to Global Pandemic." },
            { k: "2020", v: `[2020 Event Finances PDF](${F}2020.pdf)`, note: "1 event, held in February (weekend camping)." },
            { k: "2019", v: `[2019 Event Finances PDF](${F}2019.pdf)`, note: "1 event, held in January (weekend camping)." },
            { k: "2018", v: `[2018 Event Finances PDF](${F}2018.pdf)`, note: "2 events, held in January (weekend camping) and April (1-day)." },
            { k: "2017", v: `[2017 Event Finances PDF](${F}2017.pdf)`, note: "1 event, held in January 2017." },
            { k: "2016", v: `[2016 Event Finances PDF](${F}2016.pdf)`, note: "1 event, held in January 2016." },
            {
              k: "2015",
              v: `[2015 Event Finances PDF](${F}2015.pdf)`,
              note: `1 event, held in February 2015. Also [Fundraiser Finances 2015 PDF](${F}2015-fundraiser.pdf): the December 2014 and January 2015 FUNdraisers, designed to help build the local community and help subsidize the Art Grants for Love Burn 2015.`,
            },
            { k: "2014", v: `[2014 Budget](${F}2014-budget.pdf)`, note: "1 Love Burn 2014 and its two fundraising events." },
          ],
        },
      ],
    },
    {
      id: "grants",
      title: "Art impact",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: ["WE LOVE INTERACTIVE ART!", "WE HAVE RECEIVED MORE THAN 1,584 ART PROPOSALS AND GRANTED 1,000 PROJECTS!", "Let’s create even more art and magic for years to come!"],
          by: "Love Burn, Full Disclosure",
        },
        {
          t: "table",
          caption: "Art proposals received and projects granted, as printed here and on Art grants.",
          head: ["Year", "Proposals", "Granted"],
          rows: [
            ["2020", "140+", "84+"],
            ["2022", "185+", "108+"],
            ["2023", "243+", "149+"],
            ["2024", "351+", "210+"],
            ["2025", "300+ here, 310+ on [Art grants](/art-grants)", "210+"],
            ["2026", "365+ here, 326+ on [Art grants](/art-grants)", "235+ here, 226+ on [Art grants](/art-grants)"],
            ["2027", "429+", "“Offered 277+ Grants” and “229+ Granted”, both on [Art grants](/art-grants)"],
          ],
        },
      ],
    },
    {
      id: "numbers",
      title: "Inside the 2023 and 2024 reports",
      fold: true,
      blocks: [
        {
          t: "p",
          text: `From “The Love Burn Inc. Profit & Loss”: [Love Burn 2023](${F}2023.pdf), May 2022 to April 2023, and [Love Burn 2024](${F}2024.pdf), May 2023 to April 2024.`,
        },
        {
          t: "table",
          caption: "Love Burn 2023 and 2024, from the published profit and loss reports.",
          head: ["Line", "Love Burn 2023", "Love Burn 2024"],
          rows: [
            ["Income (“Invites Sales”)", "$2,119,489.62", "$2,527,300.70"],
            ["Total expense", "$2,334,902.43", "$2,384,783.75"],
            ["Net", "-$215,412.81", "$142,516.95"],
            ["Art grants, cash", "$387,070.92", "$440,091.91"],
            ["Art grant value with tickets", "$1,125,661.09 to 149 artists", "$1,424,241.91 to 210 artists"],
            ["Venue fees, licenses, permits", "$396,915.00 venue + $24,212.60 permits", "$403,564.50"],
            ["Taxes", "$212,079.35", "$273,513.80"],
            ["Ticketing", "$80,019.99", "$99,777.03"],
            ["Website and apps", "$16,313.31", "$7,909.05"],
            ["Savings reserved for future events", "$66,768.93", "$209,285.88"],
          ],
        },
      ],
    },
    {
      id: "participate",
      title: "Participate",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: [
            "You are welcome to attend or call in to our Update Meetings to learn more. The meetings are used to discuss art projects, costs, volunteer opportunities, principle education workshops, and upcoming events.",
            "Thanks for helping us build an amazing community and bring great art to South Florida!",
          ],
          by: "Love Burn, Full Disclosure",
        },
        { t: "contacts", items: [{ who: "Any questions", email: "volunteers@theloveburn.com" }] },
        {
          t: "p",
          text: "WE LOVE YOU! As a volunteer-based event, volunteering is greatly appreciated. We are so grateful to everyone volunteering for our team of Rangers, Medic, ESD, DPW, FAPS, DMV, FART, Kitchen, Placement, Porto crew aka SHIT HEADS, LNT, Leave No Trace, Gate, Fire Perimeter and many more.",
        },
        { t: "cta", items: [{ label: "Volunteering", href: "https://signup.com/go/aiDcCuM" }] },
      ],
    },
  ],
  sources: [
    { label: "Full Disclosure, theloveburn.com/fulldisclosure", url: SOURCES.finances },
    { label: "Love Burn 2024 profit and loss report (PDF)", url: SOURCES.report2024 },
    { label: "Love Burn 2023 profit and loss report (PDF)", url: SOURCES.report2023 },
    { label: "Art Awarded, theloveburn.com/artsubmissions", url: SOURCES.art },
  ],
  next: [
    { label: "Art grants", href: "/art-grants" },
    { label: "Donate to the art", href: "/donate" },
  ],
};
