"use client";

import { useMemo, useState } from "react";
import { campImg, type Crew } from "@/lib/camp-types";

const FIRST = 24;

export function Portrait({ p, sizes }: { p: Crew; sizes: string }) {
  return (
    <span className="crew-face">
      {p.face ? <img src={campImg(p.face, 420, "crew")} alt={`${p.name}.`} width={420} height={520} sizes={sizes} loading="lazy" decoding="async" /> : <span aria-hidden="true">{p.name.slice(0, 1)}</span>}
    </span>
  );
}

// The company, as in a theater program: portrait, playa name, team, one line of
// theirs. Everyone is in the HTML; the search only hides.
export function CrewWall({ crew }: { crew: Crew[] }) {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const hit = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(crew.filter((p) => words.every((w) => `${p.name} ${p.team}`.toLowerCase().includes(w))).map((p) => p.id));
  }, [crew, q]);
  const cut = !all && !q.trim();
  return (
    <div className="camps">
      <div className="camps-tools">
        <label className="camps-search">
          <span className="sr">Find a person or a team</span>
          <input type="search" value={q} placeholder="Find a person or a team" autoComplete="off" onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="camps-count" role="status">
        {hit.size === crew.length ? `${crew.length} people` : `${hit.size} of ${crew.length} people`}
      </p>
      <ul className="crew">
        {crew.map((p, i) => (
          <li key={p.id} hidden={!hit.has(p.id) || (cut && i >= FIRST)}>
            <Portrait p={p} sizes="(max-width: 640px) 46vw, 15rem" />
            <h3>{p.name}</h3>
            {p.team && <p className="crew-team">{p.team}</p>}
            {p.quote && <p className="crew-quote">{p.quote}</p>}
          </li>
        ))}
      </ul>
      {hit.size === 0 && <p className="camps-none">Nobody by that name. Try a team, like Rangers.</p>}
      {cut && crew.length > FIRST && (
        <div className="cta-row camps-more">
          <button type="button" className="btn btn-solid btn-lg" onClick={() => setAll(true)}>
            Show all {crew.length}
          </button>
        </div>
      )}
    </div>
  );
}
