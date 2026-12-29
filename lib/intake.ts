// The public forms, one definition each. The public page, the API and the admin all read this file.
// Department names come from the LB27 Volunteer Handbook directory (docs/research/event.md).
// Questions are this concept's own design: Love Burn's real forms live on other services (docs/OPEN-QUESTIONS.md).

export type IntakeField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select" | "checkbox";
  required?: boolean;
  hint?: string;
  options?: string[];
  max?: number;
};

export type IntakeKind = {
  slug: string;
  /** Stored on intake_runs.kind and on the lead or application. */
  key: string;
  lands: "lead" | "application" | "person";
  department: string | null;
  tags: string[];
  title: string;
  lede: string;
  submit: string;
  done: string;
  fields: IntakeField[];
};

const who: IntakeField[] = [
  { name: "name", label: "Your name", required: true, hint: "Legal name or playa name, whichever you go by.", max: 120 },
  { name: "email", label: "Email", type: "email", required: true, max: 254 },
];

export const CONSENT_NEWS = "Yes, add me to the Love Burn newsletter. I can leave any time.";

export const DEPARTMENTS = [
  "Accessibility", "Art (HeARTery)", "Boneyard", "Commissary", "Consent", "DMV", "DPW", "DTF", "ESD medical", "FAPS", "FAST", "Fire Perimeter",
  "Greeters", "Ice", "Kidsville", "LNT", "Open Camping Maestro", "Operations", "Parking Navigation & Towing", "Placement Concierge",
  "Placement & Gate", "Power", "PROBE Explorers", "Production (HOT & PA)", "Quartermaster", "Rangers", "Sanctuary", "Shuttles", "Ticketing", "Volunteer Headquarters",
];

const TOPICS: Record<string, string> = {
  Tickets: "Ticketing",
  Volunteering: "Volunteer Headquarters",
  "Theme camps and placement": "Placement & Gate",
  Art: "Art (HeARTery)",
  "Art cars and vehicles": "DMV",
  "Something else": "Operations",
};

export const kinds: IntakeKind[] = [
  {
    slug: "volunteer",
    key: "volunteer_interest",
    lands: "lead",
    department: "Volunteer Headquarters",
    tags: ["volunteer"],
    title: "Sign up to volunteer",
    lede: "Tell us where you would like to help. A lead from that department picks it up from here.",
    submit: "Send my signup",
    done: "Your signup is saved. In the real thing, Volunteer HQ would answer from here.",
    fields: [
      ...who,
      { name: "phone", label: "Phone", type: "tel", max: 40 },
      { name: "department", label: "Where would you like to help?", type: "select", required: true, options: ["Not sure yet", ...DEPARTMENTS] },
      { name: "first_burn", label: "Is this your first Love Burn?", type: "select", options: ["Yes", "No"] },
      { name: "about", label: "Anything we should know?", type: "textarea", hint: "Skills, days you are free, people you want to work with.", max: 2000 },
      { name: "newsletter", label: CONSENT_NEWS, type: "checkbox" },
    ],
  },
  {
    slug: "theme-camp",
    key: "theme_camp",
    lands: "application",
    department: "Placement & Gate",
    tags: ["camp_organizer"],
    title: "Register a theme camp",
    lede: "Theme camp registration for 2027 closed on September 30, 2026 on the official site. This form shows how the next round could work: one form per camp, reviewed by Placement.",
    submit: "Send camp registration",
    done: "Your camp registration is saved. In the real thing, Placement would review it and write back.",
    fields: [
      ...who,
      { name: "camp_name", label: "Camp name", required: true, max: 160 },
      { name: "headcount", label: "How many campers?", type: "number", required: true },
      { name: "returning", label: "Has this camp been to Love Burn before?", type: "select", options: ["Yes", "No"] },
      { name: "offering", label: "What does your camp bring to the burn?", type: "textarea", required: true, hint: "What people can do, see, eat or join at your camp.", max: 3000 },
      { name: "needs", label: "Space, power or sound needs", type: "textarea", max: 2000 },
    ],
  },
  {
    slug: "art-grant",
    key: "art_grant",
    lands: "application",
    department: "Art (HeARTery)",
    tags: ["artist"],
    title: "Apply for an art grant",
    lede: "Art grants are closed for 2027 on the official site. This form shows how the next round could work.",
    submit: "Send my proposal",
    done: "Your proposal is saved. In the real thing, the art team would review it and write back.",
    fields: [
      ...who,
      { name: "project", label: "Project title", required: true, max: 160 },
      { name: "description", label: "What is it?", type: "textarea", required: true, hint: "What people will see and do with it, and how big it is.", max: 4000 },
      { name: "amount", label: "Amount you are asking for, in US dollars", type: "number", required: true },
      { name: "fire", label: "Does it use fire or flame effects?", type: "select", required: true, options: ["No", "Yes"] },
      { name: "team", label: "Who is building it?", type: "textarea", max: 2000 },
    ],
  },
  {
    slug: "newsletter",
    key: "newsletter",
    lands: "person",
    department: null,
    tags: ["newsletter"],
    title: "Get the newsletter",
    lede: "Dates, ticket rounds and calls for art, by email.",
    submit: "Sign me up",
    done: "You are on the list in this concept. No email will be sent.",
    fields: [
      { name: "email", label: "Email", type: "email", required: true, max: 254 },
      { name: "name", label: "Your name", max: 120 },
    ],
  },
  {
    slug: "contact",
    key: "question",
    lands: "lead",
    department: null,
    tags: [],
    title: "Ask a question",
    lede: "Pick a topic and it goes to the department that can answer it.",
    submit: "Send my question",
    done: "Your question is saved. In the real thing, that department would answer by email.",
    fields: [
      ...who,
      { name: "topic", label: "What is it about?", type: "select", required: true, options: Object.keys(TOPICS) },
      { name: "message", label: "Your question", type: "textarea", required: true, max: 4000 },
    ],
  },
];

export const findKind = (slug: string) => kinds.find((k) => k.slug === slug);
export const topicDepartment = (topic: string) => TOPICS[topic] ?? "Operations";

export const LEAD_STAGES = [
  { key: "new", label: "New" },
  { key: "answered", label: "Answered" },
  { key: "waiting", label: "Waiting on them" },
  { key: "done", label: "Done" },
] as const;

export const APP_STAGES = [
  { key: "submitted", label: "Submitted" },
  { key: "in_review", label: "In review" },
  { key: "offered", label: "Offered" },
  { key: "accepted", label: "Accepted" },
  { key: "placed", label: "Placed" },
  { key: "declined", label: "Declined" },
  { key: "withdrawn", label: "Withdrawn" },
] as const;

export const KIND_LABELS: Record<string, string> = {
  volunteer_interest: "Volunteer signup",
  question: "Question",
  newsletter: "Newsletter",
  theme_camp: "Theme camp",
  art_grant: "Art grant",
};

/** Checks one submission against its form. Returns clean values or the first problem per field. */
export function validate(kind: IntakeKind, raw: Record<string, unknown>) {
  const values: Record<string, string | number | boolean> = {};
  const errors: Record<string, string> = {};
  for (const f of kind.fields) {
    const v = raw[f.name];
    if (f.type === "checkbox") {
      values[f.name] = v === true || v === "on" || v === "true";
      continue;
    }
    const s = typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
    if (!s) {
      if (f.required) errors[f.name] = "This one is needed.";
      continue;
    }
    if (s.length > (f.max ?? 300)) errors[f.name] = "That is too long.";
    else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) errors[f.name] = "That does not look like an email address.";
    else if (f.type === "number" && !(Number.isFinite(Number(s)) && Number(s) >= 0 && Number(s) <= 10_000_000)) errors[f.name] = "Use a number.";
    else if (f.type === "select" && !f.options?.includes(s)) errors[f.name] = "Pick one from the list.";
    else values[f.name] = f.type === "number" ? Math.round(Number(s)) : s;
  }
  return { values, errors, ok: Object.keys(errors).length === 0 };
}
