// The admin's left nav. Groups and labels come from yea.config.json. Only modules with a built screen are listed here.
import config from "@/yea.config.json";

const label = (key: string, fallback: string) => config.modules.find((m) => m.key === key)?.label ?? fallback;
const group = (key: string) => config.groups.find((g) => g.key === key)?.label ?? key;

export type NavItem = { module: string; label: string; href: string };
export const NAV: { group: string | null; items: NavItem[] }[] = [
  { group: null, items: [{ module: "home", label: label("home", "Home"), href: "/admin" }] },
  {
    group: group("grow"),
    items: [
      { module: "leads", label: label("leads", "Requests"), href: "/admin/requests" },
      { module: "people", label: label("people", "People"), href: "/admin/people" },
    ],
  },
  { group: group("sell"), items: [{ module: "pipeline", label: label("pipeline", "Applications"), href: "/admin/applications" }] },
  { group: group("make"), items: [{ module: "site", label: label("site", "Site"), href: "/admin/pages" }] },
  {
    group: group("run"),
    items: [
      { module: "team", label: label("team", "Team"), href: "/admin/team" },
      { module: "agents", label: label("agents", "Agents"), href: "/admin/agents" },
      { module: "log", label: label("log", "Log"), href: "/admin/log" },
    ],
  },
];

export const ROLE_LABELS: Record<string, string> = Object.fromEntries(config.roles.map((r) => [r.key, r.label]));
export const AGENT_FIRST_JOB = config.agent.firstJob;
