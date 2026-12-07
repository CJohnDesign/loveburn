import Link from "next/link";
import ReactDOM from "react-dom";
import { Photo, photoSrcSet } from "@/components/photo";
import { Mark, Arrow } from "@/components/mark";
import { PRIMARY } from "@/lib/site";
import { event, ticket, keyDates, numbers, volunteerLadder, shortVersion } from "@/lib/facts";

// Home. Page grammar: a poster that follows a day on the bay.
// Night (the show) > sand (start here) > night (what it is) > ember (theme)
// > night (proof) > sand (dates, hours, rules) > night (the ask).
// Rebuilt hourly so "next" and "passed" on the dates stay true.
export const revalidate = 3600;

const HERO_SIZES_TALL = "(max-aspect-ratio: 4/5) 80vh, 100vw";

const jobs = [
  {
    href: "/tickets",
    label: "Get a ticket",
    state: "Open",
    line: `On sale now. ${ticket.price} ${ticket.priceNote}. No tickets at the gate.`,
  },
  { href: "/new-here", label: "I'm new here", state: null, line: "What it is, what it costs, what to bring." },
  { href: "/art-grants", label: "Bring art", state: "Closed", line: "2027 proposals are closed. 429+ came in." },
  {
    href: "/camps/organize",
    label: "Run a theme camp",
    state: "Closed",
    line: "2027 registration closed September 30. Updates only.",
  },
  { href: "/volunteer", label: "Volunteer", state: "Open", line: "Everyone is asked for 4 hours. You need a ticket first." },
];

const strip = [
  { name: "fire-spinner", alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure." },
  { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
  { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
  { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
  { name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
] as const;

export default function Home() {
  // Preload the hero for the layout the device will actually use.
  ReactDOM.preload("/img/hero-tall-960.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: photoSrcSet("hero-tall"),
    imageSizes: HERO_SIZES_TALL,
    media: "(max-aspect-ratio: 1/1)",
    fetchPriority: "high",
  });
  ReactDOM.preload("/img/hero-wide-1440.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: photoSrcSet("hero-wide"),
    imageSizes: "100vw",
    media: "(min-aspect-ratio: 1/1)",
    fetchPriority: "high",
  });

  const today = new Date().toISOString().slice(0, 10);
  const nextIndex = keyDates.findIndex((d) => d.iso >= today);

  return (
    <>
      {/* 1. The show */}
      <section className="hero band-night" aria-labelledby="hero-title">
        <div className="hero-media">
          <picture>
            <source media="(min-aspect-ratio: 1/1)" type="image/avif" srcSet={photoSrcSet("hero-wide")} sizes="100vw" />
            <source media="(min-aspect-ratio: 1/1)" type="image/webp" srcSet={photoSrcSet("hero-wide", "webp")} sizes="100vw" />
            <source type="image/avif" srcSet={photoSrcSet("hero-tall")} sizes={HERO_SIZES_TALL} />
            <source type="image/webp" srcSet={photoSrcSet("hero-tall", "webp")} sizes={HERO_SIZES_TALL} />
            <img
              src="/img/hero-tall-960.webp"
              alt="Fireworks over the bay at night. Two people in hats, one hat ringed with lights, watch from the shore."
              width={3848}
              height={4810}
              fetchPriority="high"
              decoding="sync"
            />
          </picture>
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-in wrap">
          <p className="hero-kicker">
            <span>Love Burn {event.year}</span>
            <span className="mark-line" aria-hidden="true" />
            <span>{event.theme}</span>
          </p>
          <h1 id="hero-title" className="hero-title">
            <span>You are part</span> <span>of the show.</span>
          </h1>
          <p className="hero-lede">
            A weekend city of interactive art, built on the beach by the people who come. Not a festival. Nobody
            attends. Everybody participates.
          </p>
          <dl className="hero-facts">
            <div>
              <dt>When</dt>
              <dd>
                <time dateTime={event.startISO}>Thu to Sun, {event.datesShort}</time>
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{event.venue}, Miami</dd>
            </div>
            <div>
              <dt>Tickets</dt>
              <dd>
                {ticket.price} <small>{ticket.priceNote}</small>
              </dd>
            </div>
          </dl>
          <div className="hero-actions">
            <Link href={PRIMARY.href} className="btn btn-primary btn-lg in-hero">
              {PRIMARY.label}
              <Arrow />
            </Link>
            <Link href="/new-here" className="btn btn-ghost btn-lg">
              New here?
            </Link>
          </div>
          <p className="hero-credit">Photo: theloveburn.com. Credit pending.</p>
        </div>
      </section>

      {/* 2. Start here */}
      <section className="section band-paper" aria-labelledby="jobs-title">
        <div className="wrap">
          <Mark n="01">Start here</Mark>
          <h2 id="jobs-title" className="h2">
            What brings you to the bay?
          </h2>
          <ul className="jobs">
            {jobs.map((j, i) => (
              <li key={j.href}>
                <Link href={j.href} className="job">
                  <span className="job-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="job-label">{j.label}</span>
                  <span className="job-line">
                    {j.state && <span className={`chip chip-${j.state.toLowerCase()}`}>{j.state}</span>}
                    {j.line}
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. What it is */}
      <section className="section what band-night" aria-labelledby="what-title">
        <div className="wrap what-grid">
          <div className="what-copy">
            <Mark n="02">What it is</Mark>
            <h2 id="what-title" className="h2 h2-xl">
              This is not a festival.
            </h2>
            <p className="lede">
              {event.what}
            </p>
            <p>
              Nothing is for sale. The art, the camps and the workshops are gifts from the people next to you. You
              bring what you need to camp for the whole stay, you give at least 4 hours of your time, and you leave
              the beach the way you found it.
            </p>
            <blockquote className="mission">
              <p>{event.mission}</p>
              <footer>The mission, in their words</footer>
            </blockquote>
            <Link href="/new-here" className="link-arrow">
              First time? Read this first <Arrow />
            </Link>
          </div>
          <div className="what-photos">
            <figure className="what-photo what-photo-a">
              <Photo
                name="costume-neon"
                alt="A person in a gold jacket and a flower crown walking into a camp lit in neon."
                sizes="(max-width: 800px) 62vw, 30vw"
              />
            </figure>
            <figure className="what-photo what-photo-b">
              <Photo
                name="dome-fire-line"
                alt="A DJ under a geodesic dome with a line of flames burning along the front of the booth."
                sizes="(max-width: 800px) 52vw, 24vw"
              />
            </figure>
          </div>
        </div>
        <p className="nos wrap" aria-label="No vendors. No animals. No whiners.">
          <span aria-hidden="true">No vendors.</span> <span aria-hidden="true">No animals.</span>{" "}
          <span aria-hidden="true">No whiners.</span>
        </p>
      </section>

      {/* 4. The theme */}
      <section className="section theme band-ember" aria-labelledby="theme-title">
        <div className="wrap theme-grid">
          <div>
            <Mark n="03">The {event.year} theme</Mark>
            <h2 id="theme-title" className="theme-title">
              Showtime!
            </h2>
            <blockquote className="theme-quote">
              <p>{event.themeLine}</p>
              <footer>{event.themeBy}</footer>
            </blockquote>
            <Link href="/theme" className="link-arrow">
              Read the theme <Arrow />
            </Link>
          </div>
          <img
            className="theme-mark"
            src="/img/mark-profile-512.webp"
            srcSet="/img/mark-profile-256.webp 256w, /img/mark-profile-512.webp 512w, /img/mark-profile-900.webp 900w"
            sizes="(max-width: 800px) 56vw, 30vw"
            width={900}
            height={1080}
            alt="The Love Burn 2027 mark: a heart wearing a top hat, with a ringleader in profile inside it."
            loading="lazy"
          />
        </div>
      </section>

      {/* 5. Proof */}
      <section className="section proof band-night" aria-labelledby="proof-title">
        <div className="wrap">
          <Mark n="04">Made by the people who come</Mark>
          <h2 id="proof-title" className="h2">
            Your ticket builds this.
          </h2>
        </div>
        <div className="strip" role="region" aria-label="Photos from Love Burn. Scroll sideways for more." tabIndex={0}>
          {strip.map((p) => (
            <figure key={p.name} className="strip-item">
              <Photo name={p.name} alt={p.alt} sizes="(max-width: 800px) 70vw, 24vw" />
            </figure>
          ))}
        </div>
        <div className="wrap">
          <p className="strip-note">Photos from theloveburn.com. Photographer credits pending.</p>
          <dl className="numbers">
            {numbers.map((n) => (
              <div key={n.value} className="number">
                <dt>{n.value}</dt>
                <dd>
                  {n.label}{" "}
                  <a href={n.source} rel="noopener" className="src">
                    Source
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <Link href="/finances" className="link-arrow">
            See where the money goes <Arrow />
          </Link>
        </div>
      </section>

      {/* 6. Dates, hours, rules */}
      <section className="section band-paper" aria-labelledby="dates-title">
        <div className="wrap split">
          <div className="split-head">
            <Mark n="05">Key dates</Mark>
            <h2 id="dates-title" className="h2">
              Put these on the fridge.
            </h2>
            <p className="muted">
              All dates are 2027, Eastern time. Burn nights and the full schedule are not published yet. They will be
              listed here when they are.
            </p>
            <Link href="/schedule" className="link-arrow">
              Dates and schedule <Arrow />
            </Link>
          </div>
          <ol className="dates">
            {keyDates.map((d, i) => {
              const past = d.iso < today && i !== nextIndex;
              return (
                <li key={d.when} className={past ? "date is-past" : i === nextIndex ? "date is-next" : "date"}>
                  <time dateTime={d.iso}>{d.when}</time>
                  <p>
                    {i === nextIndex && <span className="chip chip-open">Next</span>}
                    {past && <span className="chip chip-closed">Passed</span>}
                    {d.what}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section hours band-paper" aria-labelledby="hours-title">
        <div className="wrap split">
          <div className="split-head">
            <Mark n="06">Take part</Mark>
            <h2 id="hours-title" className="h2">
              Everyone gives four hours.
            </h2>
            <p className="muted">
              Love Burn runs on volunteers before, during and after. Give more and next year gets cheaper.
            </p>
            <Link href="/volunteer" className="link-arrow">
              Pick a shift <Arrow />
            </Link>
          </div>
          <ol className="ladder">
            {volunteerLadder.map((s, i) => (
              <li key={s.hours} className={`rung rung-${i + 1}`}>
                <span className="rung-hours">{s.hours}</span>
                <span className="rung-shifts">{s.shifts}</span>
                <span className="rung-reward">{s.reward}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rules band-paper" aria-labelledby="rules-title">
        <div className="wrap">
          <Mark n="07">The short version</Mark>
          <h2 id="rules-title" className="h2">
            Eight things to know before you pack.
          </h2>
          <ol className="rule-list">
            {shortVersion.map((r) => (
              <li key={r.rule}>
                <strong>{r.rule}</strong>
                <span>{r.more}</span>
              </li>
            ))}
          </ol>
          <Link href="/guide" className="link-arrow">
            The full survival guide <Arrow />
          </Link>
        </div>
      </section>

      {/* 7. The ask */}
      <section className="closing band-night" aria-labelledby="closing-title">
        <div className="wrap">
          <p className="stamp">
            {event.datesLong} / {event.venue}
          </p>
          <h2 id="closing-title" className="closing-title">
            Welcome home.
          </h2>
          <div className="hero-actions">
            <Link href={PRIMARY.href} className="btn btn-primary btn-lg">
              {PRIMARY.label}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
