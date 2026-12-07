import config from "@/yea.config.json";
import sitemap from "@/lib/sitemap.json";

export type Page = {
  path: string;
  title: string;
  group: string;
  nav: boolean;
  built?: boolean;
  isNew?: boolean;
  from: string[];
  holds: string;
};

export const company = config.company;
export const groups = sitemap.groups;
export const pages = sitemap.pages as Page[];

export const pagesIn = (group: string) => pages.filter((p) => p.group === group && p.nav);
export const findPage = (path: string) => pages.find((p) => p.path === path);

// One primary action, one label, everywhere. Every button on the site goes
// to the internal tickets page; only that page links out to the ticket store.
export const PRIMARY = { label: "Get tickets", href: "/tickets" } as const;

export const OFFICIAL_SITE = "https://theloveburn.com";
export const CONCEPT_LINE = "Redesign concept, not the official site.";
