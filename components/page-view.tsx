import Link from "next/link";
import type { PageDoc } from "@/lib/content";
import type { Page } from "@/lib/site";
import { groups, pagesIn, OFFICIAL_SITE } from "@/lib/site";
import { Mark, Arrow } from "@/components/mark";
import { Blocks, ChipTag, rich, A } from "@/components/blocks";

// Renders one page from its content file. Two grammars:
// "editorial" is chapters on paper with a contents rail.
// "bands" gives every section its own full-width band.
export function PageView({ page, doc }: { page: Page; doc: PageDoc }) {
  const group = groups.find((g) => g.key === page.group)!;
  const groupN = String(groups.indexOf(group) + 1).padStart(2, "0");
  const siblings = pagesIn(page.group).filter((p) => p.path !== page.path);
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <>
      <section className="page-head band-night">
        <div className="wrap">
          <Mark n={groupN}>{group.label}</Mark>
          <h1 className="h1">{page.title}</h1>
          <p className="lede">
            {doc.chip && <ChipTag chip={doc.chip} />}
            {rich(doc.lede)}
          </p>
          {doc.headFacts && (
            <dl className="hero-facts head-facts">
              {doc.headFacts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {doc.grammar === "editorial" ? (
        <div className="section band-paper article">
          <div className="wrap article-grid">
            {doc.sections.length > 1 && (
              <nav className="rail" aria-label="On this page">
                <h2 className="stamp">On this page</h2>
                <ol>
                  {doc.sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span aria-hidden="true">{n(i)}</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="chapters">
              {doc.sections.map((s, i) => (
                <section className="chapter" id={s.id} key={s.id} aria-labelledby={`${s.id}-t`}>
                  <p className="stamp chapter-n">{s.kicker ?? n(i)}</p>
                  <h2 className="h2 chapter-title" id={`${s.id}-t`}>
                    {s.title}
                  </h2>
                  <Blocks blocks={s.blocks} />
                </section>
              ))}
            </div>
          </div>
        </div>
      ) : (
        doc.sections.map((s, i) => (
          <section
            className={`section band-${s.band ?? (i % 2 ? "night" : "paper")} band-section${s.poster ? " poster" : ""}`}
            id={s.id}
            key={s.id}
            aria-labelledby={`${s.id}-t`}
          >
            <div className="wrap band-in">
              <div className="band-head">
                <p className="stamp chapter-n">{s.kicker ?? n(i)}</p>
                <h2 className={s.poster ? "poster-title" : "h2"} id={`${s.id}-t`}>
                  {s.title}
                </h2>
              </div>
              <div className="band-body">
                <Blocks blocks={s.blocks} />
              </div>
            </div>
          </section>
        ))
      )}

      <section className="section band-night after" aria-label="Where to go next">
        <div className="wrap after-grid">
          <div>
            {doc.next && doc.next.length > 0 && (
              <>
                <h2 className="stamp after-h">Next</h2>
                <ul className="next-list">
                  {doc.next.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>
                        <span>{l.label}</span> <Arrow />
                      </A>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="sources">
              <h2 className="stamp after-h">Where this comes from</h2>
              <p>
                Read on December 7, 2026 from the pages below. This is a concept, so if anything differs,{" "}
                <a href={OFFICIAL_SITE} rel="noopener" className="ext">
                  the official site
                </a>{" "}
                is right.
              </p>
              <ul>
                {doc.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" className="ext">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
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
