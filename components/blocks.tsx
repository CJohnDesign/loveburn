import Link from "@/components/link";
import { Fragment } from "react";
import type { Block, Chip, Rich, Cta } from "@/lib/content";
import { Photo } from "@/components/photo";
import { Arrow } from "@/components/mark";
import { LIVE } from "@/lib/live";
import { Portrait } from "@/components/camps/crew";
import crewData from "@/lib/crew.json";
import type { Crew } from "@/lib/camp-types";
import { Embed } from "@/components/embed";
import { GuideShow } from "@/components/show/guide-show";
import { ConceptForm } from "@/components/concept-form";
import { IntakeForm } from "@/components/intake-form";
import { findKind } from "@/lib/intake";
import { volunteerLadder } from "@/lib/facts";

// Inline marks: [label](href) and **strong**. Nothing else.
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function rich(text: Rich): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={i++}>{m[3]}</strong>);
    else out.push(<A key={i++} href={m[2]}>{m[1]}</A>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function A({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const mail = href.startsWith("mailto:");
  return (
    <a href={href} className={[className, mail ? "" : "ext"].filter(Boolean).join(" ") || undefined} rel={mail ? undefined : "noopener"}>
      {children}
    </a>
  );
}

const paras = (t: Rich | Rich[]) => (Array.isArray(t) ? t : [t]);

export function ChipTag({ chip }: { chip: Chip }) {
  return <span className={`chip chip-${chip.kind}`}>{chip.label}</span>;
}

function CtaRow({ items }: { items: Cta[] }) {
  return (
    <div className="cta-row">
      {items.map((c, i) => (
        <A key={c.href + i} href={c.href} className={`btn btn-${c.kind ?? (i === 0 ? "solid" : "outline")} btn-lg`}>
          {c.label}
        </A>
      ))}
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "crew": {
      // One face from each of eight teams.
      const all = (crewData.crew as Crew[]).filter((p) => p.face);
      const some = all.filter((p, i) => all.findIndex((x) => x.team === p.team) === i).filter((_, i, l) => i % Math.max(1, Math.floor(l.length / 8)) === 0).slice(0, 8);
      return (
        <div className="crew-row">
          <Link href="/crew" aria-label="Meet the crew">
            {some.map((p) => (
              <Portrait key={p.id} p={p} sizes="9rem" />
            ))}
          </Link>
          <CtaRow items={[{ label: `Meet all ${crewData.crew.length}`, href: "/crew", kind: "solid" }]} />
        </div>
      );
    }
    case "p":
      return (
        <>
          {paras(b.text).map((p, i) => (
            <p className="prose-p" key={i}>
              {rich(p)}
            </p>
          ))}
        </>
      );
    case "theirs":
      return (
        <figure className="theirs">
          <blockquote>
            {paras(b.text).map((p, i) => (
              <p key={i}>{rich(p)}</p>
            ))}
          </blockquote>
          <figcaption className="stamp">{b.href ? <A href={b.href}>{b.by}</A> : b.by}</figcaption>
        </figure>
      );
    case "list":
      return (
        <ul className="bullets">
          {b.items.map((it, i) => (
            <li key={i}>{rich(it)}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="steps">
          {b.items.map((s, i) => (
            <li key={i}>
              <strong>{s.title}</strong>
              <span>{rich(s.text)}</span>
            </li>
          ))}
        </ol>
      );
    case "facts":
      return (
        <dl className="facts">
          {b.rows.map((r, i) => (
            <div key={i}>
              <dt>{r.k}</dt>
              <dd>
                {rich(r.v)}
                {r.note && <small>{rich(r.note)}</small>}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "table":
      return (
        <div className="table-wrap" role="region" aria-label={b.caption} tabIndex={0}>
          <table className="table">
            <caption>{b.caption}</caption>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        {c}
                      </th>
                    ) : (
                      <td key={j}>{rich(c)}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cards":
      return (
        <ul className="cards">
          {b.items.map((c, i) => (
            <li className={`card${c.chip?.kind === "closed" ? " is-off" : ""}`} key={i}>
              {c.chip && <ChipTag chip={c.chip} />}
              <h3 className="card-title">{c.title}</h3>
              {c.big && <p className="card-big">{c.big}</p>}
              {c.small && <p className="card-small">{c.small}</p>}
              {c.lines && (
                <dl className="card-lines">
                  {c.lines.map((l) => (
                    <div key={l.k}>
                      <dt>{l.k}</dt>
                      <dd>{l.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {c.text && <p className="card-text">{rich(c.text)}</p>}
            </li>
          ))}
        </ul>
      );
    case "rows":
      return (
        <ul className="jobs jobs-inner">
          {b.items.map((r, i) => (
            <li key={r.href + i}>
              <A href={r.href} className="job">
                <span className="job-label">{r.label}</span>
                <span className="job-line">
                  {r.chip && <ChipTag chip={r.chip} />}
                  {rich(r.line)}
                </span>
                <Arrow />
              </A>
            </li>
          ))}
        </ul>
      );
    case "faq":
      return (
        <div className="faq">
          {b.items.map((f, i) => (
            <details key={i}>
              <summary>
                <span>{f.q}</span>
              </summary>
              <div className="faq-a">
                {paras(f.a).map((p, j) => (
                  <p key={j}>{rich(p)}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      );
    case "dates": {
      const today = new Date().toISOString().slice(0, 10);
      const nextIdx = b.items.findIndex((d) => d.iso >= today);
      return (
        <ol className="dates">
          {b.items.map((d, i) => {
            const past = d.iso < today;
            const next = i === nextIdx;
            return (
              <li className={`date${past ? " is-past" : ""}${next ? " is-next" : ""}`} key={d.iso + d.what}>
                <time dateTime={d.iso}>{d.when}</time>
                <p>
                  {next && <span className="chip chip-next">Next</span>}
                  {past && <span className="chip chip-closed">Passed</span>}
                  {d.what}{" "}
                  {!LIVE && (
                    <a className="src" href={d.source} rel="noopener">
                      Source
                    </a>
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      );
    }
    case "unknown":
      return (
        <p className="unknown">
          <span className="chip chip-closed">Not published yet</span>
          {rich(b.text)}
        </p>
      );
    case "callout":
      return (
        <aside className="callout">
          <h3 className="callout-title">{b.title}</h3>
          {paras(b.text).map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </aside>
      );
    case "cta":
      return (
        <div className="cta">
          <CtaRow items={b.items} />
          {b.note && <p className="cta-note">{rich(b.note)}</p>}
        </div>
      );
    case "yesno":
      return (
        <div className="yesno">
          <div className="yes">
            <h3 className="stamp">{b.yesTitle}</h3>
            <ul>
              {b.yes.map((y, i) => (
                <li key={i}>{rich(y)}</li>
              ))}
            </ul>
          </div>
          <div className="no">
            <h3 className="stamp">{b.noTitle}</h3>
            <ul>
              {b.no.map((n, i) => (
                <li key={i}>{rich(n)}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "photos":
      return (
        <div className={`photo-row photo-row-${Math.min(b.items.length, 3)}`}>
          {b.items.map((p) => (
            <figure key={p.name}>
              <Photo name={p.name} alt={p.alt} sizes="(max-width: 640px) 90vw, 30vw" />
              {(p.credit || !LIVE) && <figcaption className="strip-note">{p.credit ?? "Photo: theloveburn.com. Credit pending."}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case "contacts":
      return (
        <ul className="contacts">
          {b.items.map((c, i) => {
            const href = c.email ? `mailto:${c.email}` : c.href!;
            return (
              <li key={i}>
                <span className="contact-who">{c.who}</span>
                <A href={href} className="contact-how">
                  {c.email ?? c.label ?? c.href}
                </A>
                {c.note && <span className="contact-note">{rich(c.note)}</span>}
              </li>
            );
          })}
        </ul>
      );
    case "numbers":
      return (
        <dl className="numbers numbers-inner">
          {b.items.map((n) => (
            <div className="number" key={n.label}>
              <dt>{n.value}</dt>
              <dd>
                {n.label}
                {!LIVE && (
                  <a className="src" href={n.source} rel="noopener">
                    Source
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "ladder":
      return (
        <ol className="ladder">
          {volunteerLadder.map((r, i) => (
            <li className={`rung rung-${i + 1}`} key={r.hours}>
              <span className="rung-hours">{r.hours}</span>
              <span className="rung-shifts">{r.shifts}</span>
              <span className="rung-reward">{r.reward}</span>
            </li>
          ))}
        </ol>
      );
    case "embed":
      return <Embed src={b.src} title={b.title} open={b.open} height={b.height} />;
    case "show":
      return <GuideShow acts={b.acts} />;
    case "videos":
      return (
        <div className="videos">
          {b.items.map((v) => (
            <figure key={v.id}>
              <Embed
                src={`https://www.youtube-nocookie.com/embed/${v.id}${v.list ? `?list=${v.list}` : ""}`}
                title={v.title}
                open={`https://www.youtube.com/watch?v=${v.id}${v.list ? `&list=${v.list}` : ""}`}
                ratio="16 / 9"
              />
              <figcaption className="strip-note">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "form": {
      // Contact and News write to the concept's own CRM. The rest (report, feedback) still send nothing.
      const live = findKind(b.id === "news" ? "newsletter" : b.id);
      if (live) return <IntakeForm kind={live} />;
      return <ConceptForm fields={b.fields} submit={b.submit} done={<Fragment>{rich(b.done)}</Fragment>} />;
    }
  }
}
