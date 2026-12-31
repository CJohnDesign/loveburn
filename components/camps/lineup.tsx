import data from "@/lib/events.json";
import type { Event } from "@/lib/camp-types";
import { A } from "@/components/blocks";
import { SOURCES } from "@/lib/facts";

const events = data.events as Event[];
const TZ = "America/New_York";
const day = (d: string) => new Date(d).toLocaleDateString("en-US", { timeZone: TZ, weekday: "long", month: "long", day: "numeric" });
const time = (d: string) => new Date(d).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).replace(":00", "");

// Workshops, music and dance, day by day, from Airtable. Only this year's
// events are ever imported, so an empty list means the lineup is not out yet.
export function Lineup() {
  if (!events.length)
    return (
      <div className="soon">
        <p className="soon-big">Coming soon</p>
        <p className="lede">The {data.year} lineup of workshops, music and dance goes up here as camps share it.</p>
        <div className="cta-row">
          <A href="/history#music" className="btn btn-solid btn-lg">
            Share your event
          </A>
          <A href={SOURCES.dust} className="btn btn-outline btn-lg">
            Get the Dust app
          </A>
        </div>
      </div>
    );
  const days = [...new Set(events.map((e) => day(e.start)))];
  return (
    <div className="lineup">
      {days.map((d) => (
        <section key={d} aria-label={d}>
          <h3>{d}</h3>
          <ul>
            {events
              .filter((e) => day(e.start) === d)
              .map((e) => (
                <li key={e.id}>
                  <details>
                    <summary>
                      <span className="lineup-time">{time(e.start)}</span>
                      <span className="lineup-name">{e.name}</span>
                      <span className="lineup-where">{[e.camp || e.where, e.by].filter(Boolean).join(", ")}</span>
                    </summary>
                    <div className="lineup-more">
                      {e.type && <p className="chip chip-next">{e.type}</p>}
                      {e.end && (
                        <p>
                          {time(e.start)} to {time(e.end)}
                        </p>
                      )}
                      {e.about.split("\n").map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </details>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
