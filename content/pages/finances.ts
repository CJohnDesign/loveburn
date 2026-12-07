import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const PDF = "https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/";

// Where the money goes. Grammar: chaptered editorial with numbers.
// Every figure is copied from their finances page or from a report PDF.
export const page: PageDoc = {
  path: "/finances",
  lede: "Love Burn has published a profit and loss report for every event since 2014. Here they are, with the founder's letter and the art grant counts.",
  grammar: "editorial",
  sections: [
    {
      id: "letter",
      title: "The founder's letter",
      blocks: [
        {
          t: "theirs",
          text: [
            "Hello Love Burners,",
            "Thank you for making every Love Burn event an extraordinary experience for all who participate. We look forward to creating even more magic in the coming years.",
            "We are proud to be fully transparent with our finances, which you can review here for every year. As you will see, Love Burn is dedicated to fostering, sharing, and celebrating Interactive Art in all its forms.",
            "In addition to providing Art Grants, we provide artists with additional support including propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor. Our commitment to transparency reflects our dedication to making art and creativity the heart of the event.",
            "With Unconditional Love,",
          ],
          by: "Prosperity, Founder of Love Burn",
          href: SOURCES.finances,
        },
      ],
    },
    {
      id: "ticket",
      title: "What a ticket pays for",
      blocks: [
        {
          t: "theirs",
          text: "The ticket funds are used to create a great community camping event. These funds provide participants like you that travel from nearby and around the world with power, trash services, a beautiful venue, parking, convenience to 2 nearby airports, security, fire teams, medical support, bathrooms, showers, memorable shwag, and countless other services that make the event not only possible but enjoyable.",
          by: "Love Burn, Full Disclosure",
          href: SOURCES.finances,
        },
        {
          t: "p",
          text: "Everyone buys a ticket, and the event is run by volunteers. Today's prices, with fees, are on [Tickets](/tickets).",
        },
      ],
    },
    {
      id: "reports",
      title: "The two newest reports we could read",
      blocks: [
        {
          t: "p",
          text: `Figures are copied from the reports titled “The Love Burn Inc. Profit & Loss”: [Love Burn 2023](${SOURCES.report2023}) covers May 2022 to April 2023, and [Love Burn 2024](${SOURCES.report2024}) covers May 2023 to April 2024.`,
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
        {
          t: "unknown",
          text: "The 2025 and 2026 reports could not be read. On December 7, 2026 the links labeled 2026 and 2025 on their finances page opened the 2024 and 2023 files.",
        },
      ],
    },
    {
      id: "grants",
      title: "Art grants by year",
      blocks: [
        {
          t: "theirs",
          text: "WE HAVE RECEIVED MORE THAN 1,584 ART PROPOSALS AND GRANTED 1,000 PROJECTS!",
          by: "Love Burn, Full Disclosure",
          href: SOURCES.finances,
        },
        {
          t: "p",
          text: `Two of their pages print the counts: [Full Disclosure](${SOURCES.finances}) and [Art Awarded](${SOURCES.art}). They agree for most years. Where they differ, both figures are shown.`,
        },
        {
          t: "table",
          caption: "Art proposals received and projects granted, as printed on their two pages.",
          head: ["Year", "Proposals", "Granted"],
          rows: [
            ["2020", "140+", "84+"],
            ["2022", "185+", "108+"],
            ["2023", "243+", "149 on one page, 149+ on the other"],
            ["2024", "351+", "210+"],
            ["2025", "300+ on one page, 310+ on the other", "210+"],
            ["2026", "365+ on one page, 326+ on the other", "235+ on one page, 226+ on the other"],
            ["2027", "429+", "“Offered 277+ Grants” and “229+ Granted”, both on the same page"],
          ],
        },
        {
          t: "p",
          text: "Grants are more than cash. Their list of extra support: propane, power, heavy equipment, transportation, food, tools, tickets and extra labor. How grants work is on [Art grants](/art-grants).",
        },
      ],
    },
    {
      id: "every-year",
      title: "A report for every year",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "2026", v: "Not readable on December 7, 2026.", note: "The link labeled 2026 opens the 2024 file." },
            { k: "2025", v: "Not readable on December 7, 2026.", note: "The link labeled 2025 opens the 2023 file." },
            { k: "2024", v: `[2024 event finances, PDF](${SOURCES.report2024})`, note: "One event, held in February." },
            { k: "2023", v: `[2023 event finances, PDF](${SOURCES.report2023})`, note: "One event, held in February." },
            { k: "2022", v: `[2022 event finances, PDF](${PDF}6390e80a5c70341e14ff3d67.pdf)`, note: "One event, held in February." },
            { k: "2021", v: "No report.", note: "Their line: “No Event Occurred in 2021 due to Global Pandemic.”" },
            { k: "2020", v: `[2020 event finances, PDF](${PDF}6390e82cf267e23cc941a357.pdf)`, note: "One event, held in February." },
            { k: "2019", v: `[2019 event finances, PDF](${PDF}6390e8ae93f0ab06a1d64c53.pdf)`, note: "One event, held in January." },
            {
              k: "2018",
              v: `[2018 event finances, PDF](${PDF}6390e84e5c703409acff3d89.pdf)`,
              note: "Two events: a weekend camping event in January and a one-day event in April.",
            },
            { k: "2017", v: `[2017 event finances, PDF](${PDF}6390e868f267e200be41a381.pdf)`, note: "One event, held in January." },
            { k: "2016", v: `[2016 event finances, PDF](${PDF}6390e87b93f0ab0ec9d64c13.pdf)`, note: "One event, held in January." },
            {
              k: "2015",
              v: `[2015 event finances, PDF](${PDF}6390e88c93f0abb6a1d64c29.pdf)`,
              note: `One event, held in February. Also a [fundraiser report](${PDF}6390e96ef267e2997941a482.pdf) for December 2014 and January 2015, which helped pay for the 2015 art grants.`,
            },
            { k: "2014", v: `[2014 budget, PDF](${PDF}6390e89993f0ab74bcd64c2d.pdf)`, note: "The first Love Burn and its two fundraising events." },
          ],
        },
      ],
    },
    {
      id: "ask",
      title: "Ask about the numbers",
      blocks: [
        {
          t: "theirs",
          text: "You are welcome to attend or call in to our Update Meetings to learn more. The meetings are used to discuss art projects, costs, volunteer opportunities, principle education workshops, and upcoming events.",
          by: "Love Burn, Full Disclosure",
          href: SOURCES.finances,
        },
        {
          t: "contacts",
          items: [{ who: "Questions", email: "volunteers@theloveburn.com", note: "The address their finances page gives for any question." }],
        },
        { t: "unknown", text: "When and where the update meetings happen is not on their site." },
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
