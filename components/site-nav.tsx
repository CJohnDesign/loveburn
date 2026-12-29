import Link from "@/components/link";
import { Logo } from "@/components/logo";
import { Menu } from "@/components/menu";
import { groups, pagesIn, PRIMARY } from "@/lib/site";
import { event } from "@/lib/facts";

const QUICK = [
  { href: "/new-here", label: "New here?" },
  { href: "/tickets", label: "Tickets" },
  { href: "/participate", label: "Take part" },
  { href: "/guide", label: "Guide" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const menuGroups = groups.map((g) => ({
    ...g,
    links: pagesIn(g.key).map((p) => ({ path: p.path, title: p.title })),
  }));
  return (
    <>
      <header className="nav band-night">
        <Logo />
        <p className="nav-when">
          {event.datesShort} <span aria-hidden="true">{"\u2605"}</span> <span className="nav-where">Virginia Key, Miami</span>
        </p>
        <nav className="nav-links" aria-label="Main">
          {QUICK.map((q) => (
            <Link key={q.href} href={q.href}>
              {q.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Menu groups={menuGroups} cta={PRIMARY} />
          <Link href={PRIMARY.href} className="btn btn-primary btn-sm">
            {PRIMARY.label}
          </Link>
        </div>
      </header>
    </>
  );
}
