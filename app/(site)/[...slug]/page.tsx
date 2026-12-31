import Link from "@/components/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { Mark, Arrow } from "@/components/mark";
import { PageView } from "@/components/page-view";
import { docs } from "@/content";
import { artMeta, campMeta, pageMeta } from "@/lib/meta";
import { CampPage } from "@/components/camps/camp-page";
import { ArtPage } from "@/components/camps/art-page";
import { allArt, artAlias, findArt } from "@/lib/art";
import { allCamps, campAlias, findCamp } from "@/lib/camps";
import { pages, groups, pagesIn, findPage, OFFICIAL_SITE, PRIMARY } from "@/lib/site";

// Every page in the sitemap except Home renders here, from its content file
// in content/pages/. A page whose file has no sections yet falls back to the
// designed "next up" state, so the nav never hits a 404.
// Rebuilt hourly so "next" and "passed" on date lists stay true.
//
// Unknown addresses reach this page too. Their site answers /SOPP and /Tickets
// the same as the lower-case path and their own pages link them that way, so a
// path with a capital letter is sent to its lower-case form. This is not done in
// proxy.ts: Vercel ignores case when it matches a proxy, so it ran, and was
// billed, on every page view. Here code runs only when no ready-made page fits.
export const dynamicParams = true;
export const revalidate = 3600;

export function generateStaticParams() {
  return [...pages.filter((p) => p.path !== "/").map((p) => p.path), ...allCamps.map((c) => `/camps/${c.slug}`), ...allArt.map((a) => `/art/${a.slug}`)].map((p) => ({ slug: p.slice(1).split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const camp = slug.length === 2 && slug[0] === "camps" ? findCamp(slug[1]) : undefined;
  if (camp) return campMeta(camp);
  const piece = slug.length === 2 && slug[0] === "art" ? findArt(slug[1]) : undefined;
  if (piece) return artMeta(piece);
  return pageMeta("/" + slug.join("/"));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  if (path !== path.toLowerCase()) redirect(path.toLowerCase());
  const page = findPage(path);
  // /camps/<slug>: one page per theme camp. Old and run-together names redirect.
  if (!page && slug.length === 2 && slug[0] === "camps") {
    const camp = findCamp(slug[1]);
    if (camp) return <CampPage c={camp} />;
    const now = campAlias(slug[1]);
    if (now) permanentRedirect(`/camps/${now}`);
  }
  if (!page && slug.length === 2 && slug[0] === "art") {
    const piece = findArt(slug[1]);
    if (piece) return <ArtPage a={piece} />;
    const now = artAlias(slug[1]);
    if (now) permanentRedirect(`/art/${now}`);
  }
  if (!page) notFound();
  const doc = docs.get(path);
  if (doc && doc.sections.length > 0) return <PageView page={page} doc={doc} />;

  const group = groups.find((g) => g.key === page.group)!;
  const siblings = pagesIn(page.group).filter((p) => p.path !== page.path);
  const live = page.from.filter((f) => /^\/[\w\-/]*$/.test(f));

  return (
    <>
      <section className="page-head band-night">
        <div className="wrap">
          <Mark>{group.label}</Mark>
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
