"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "@/components/link";
import type { Camp, Dir } from "@/lib/camp-types";
import { CampFace } from "@/components/camps/face";

export type Card = Pick<Camp, "slug" | "name" | "from" | "regions" | "logo" | "photos"> & { find: string };
const FIRST = 24;
const plain = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

// The wall of handbills. Every camp is in the page's HTML from the start, so
// links work for search engines and without scripts. Search and the region
// buttons only hide what does not match, and both are kept in the address.
type Props = { cards: Card[]; regions: { name: string; n: number }[]; dir?: Dir; many?: string; hint?: string; none?: string };
export function CampDirectory({ cards, regions, dir = "camps", many = "camps", hint = "Find a camp or a town", none = "No camp matches that. Try one word of its name." }: Props) {
  const [q, setQ] = useState("");
  const [from, setFrom] = useState("");
  const [all, setAll] = useState(false);
  const dq = useDeferredValue(q);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQ(p.get("q") ?? "");
    setFrom(p.get("from") ?? "");
    setAll(p.has("all"));
  }, []);

  const save = (next: { q?: string; from?: string; all?: boolean }) => {
    const v = { q, from, all, ...next };
    const p = new URLSearchParams();
    if (v.q.trim()) p.set("q", v.q.trim());
    if (v.from) p.set("from", v.from);
    if (v.all) p.set("all", "1");
    history.replaceState(history.state, "", location.pathname + (p.size ? `?${p}` : ""));
  };

  const shown = useMemo(() => {
    const words = plain(dq).split(/\s+/).filter(Boolean);
    return new Set(cards.filter((c) => (!from || c.regions.includes(from)) && words.every((w) => c.find.includes(w))).map((c) => c.slug));
  }, [cards, dq, from]);
  const cut = !all && !dq.trim() && !from;
  let seen = 0;

  return (
    <div className="camps">
      <div className="camps-tools">
        <label className="camps-search">
          <span className="sr">{hint}</span>
          <input
            type="search"
            value={q}
            placeholder={hint}
            autoComplete="off"
            onChange={(e) => {
              setQ(e.target.value);
              save({ q: e.target.value });
            }}
          />
        </label>
        {regions.length > 0 && <div className="camps-from" role="group" aria-label="Where camps come from">
          {[{ name: "", n: cards.length }, ...regions].map((r) => (
            <button
              key={r.name}
              type="button"
              aria-pressed={from === r.name}
              onClick={() => {
                setFrom(r.name);
                save({ from: r.name });
              }}
            >
              {r.name || "Everywhere"} <span>{r.n}</span>
            </button>
          ))}
        </div>}
      </div>
      <p className="camps-count" role="status">
        {shown.size === cards.length ? `${cards.length} ${many}` : `${shown.size} of ${cards.length} ${many}`}
      </p>
      <ul className="bills">
        {cards.map((c) => {
          const hit = shown.has(c.slug) && !(cut && seen >= FIRST);
          if (hit) seen++;
          return (
            <li key={c.slug} hidden={!hit}>
              <Link href={`/${dir}/${c.slug}`} className="handbill">
                <CampFace dir={dir} c={c} sizes="(max-width: 640px) 46vw, (max-width: 1100px) 30vw, 19rem" />
                <span className="bill-name">{c.name}</span>
                {c.from && <span className="bill-from">{c.from}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
      {shown.size === 0 && (
        <p className="camps-none">
          {none}
        </p>
      )}
      {cut && cards.length > FIRST && (
        <div className="cta-row camps-more">
          <button
            type="button"
            className="btn btn-solid btn-lg"
            onClick={() => {
              setAll(true);
              save({ all: true });
            }}
          >
            Show all {cards.length}
          </button>
        </div>
      )}
    </div>
  );
}
