import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mark, Arrow } from "@/components/mark";
import { pages, groups, pagesIn, findPage, OFFICIAL_SITE, PRIMARY } from "@/lib/site";

// Every page in the new sitemap that is not built yet gets this designed
// "next up" state instead of a 404, so the nav works end to end.
// Finished pages get their own route folder and leave this list.
export const dynamicParams = false;

export function generateStaticParams() {
  return pages.filter((p) => !p.built).map((p) => ({ slug: p.path.slice(1).split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage("/" + slug.join("/"));
  return { title: page?.title ?? "Not found" };
}

export default async function PlannedPage({ params }: Props) {
  const { slug } = await params;
  const page = findPage("/" + slug.join("/"));
  if (!page) notFound();
  const group = groups.find((g) => g.key === page.group)!;
  const siblings = pagesIn(page.group).filter((p) => p.path !== page.path);
  const live = page.from.filter((f) => /^\/[\w\-/]*$/.test(f));

  return (
    <>
      <section className="page-head band-night">
        <div className="wrap">
          <Mark n={String(groups.indexOf(group) + 1).padStart(2, "0")}>{group.label}</Mark>
          <h1 className="h1">{page.title}</h1>
          <p className="lede">{group.blurb}</p>
        </div>
      </section>
      <section className="section band-paper">
        <div className="wrap planned">
          <div className="planned-main">
            <p className="chip chip-next">Next up in this concept</p>
            <h2 className="h3">What this page will hold</h2>
            <p className="lede">{page.holds}</p>
            {page.isNew && <p className="muted">The current site has no page for this.</p>}
            {live.length > 0 && (
              <>
                <h2 className="h3">On the official site today</h2>
                <ul className="plain-links">
                  {live.map((f) => (
                    <li key={f}>
                      <a href={OFFICIAL_SITE + f} rel="noopener">
                        theloveburn.com{f}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="hero-actions">
              <Link href="/" className="btn btn-solid">
                Back to home
              </Link>
              {page.path !== PRIMARY.href && (
                <Link href={PRIMARY.href} className="btn btn-outline">
                  {PRIMARY.label}
                </Link>
              )}
            </div>
          </div>
          <nav className="planned-side" aria-label={`More in ${group.label}`}>
            <h2 className="stamp">More in {group.label}</h2>
            <ul>
              {siblings.map((s) => (
                <li key={s.path}>
                  <Link href={s.path}>
                    {s.title} <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
