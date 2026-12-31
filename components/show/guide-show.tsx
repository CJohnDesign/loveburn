"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Act } from "@/lib/content";
import Link from "@/components/link";
import { Arrow, Flourish } from "@/components/mark";
import { Bulbs } from "@/components/show/bulbs";
import { scroller } from "@/components/show/show";

// The survival guide as a show: one button opens a theater, each video is an
// act, and each act ends on its one takeaway and rolls into the next. What has
// been watched is kept on this device only. Without scripts every act is a
// plain link to its video.
const KEY = "lb-guide-acts";
const WAIT = 6;
const src = (a: Act) => `/videos/guide/${a.file}.mp4`;
const poster = (a: Act) => `/videos/guide/${a.file}.webp`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function GuideShow({ acts }: { acts: Act[] }) {
  const box = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [ended, setEnded] = useState(false);
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(v)) setSeen(v.filter((x) => typeof x === "string"));
    } catch {}
  }, []);

  const done = (a: Act) => seen.includes(a.file);
  const count = acts.filter(done).length;
  const all = count === acts.length;
  const resume = all ? 0 : Math.max(0, acts.findIndex((a) => !done(a)));
  const act = acts[at];
  const last = at === acts.length - 1;
  const minutes = Math.round(acts.reduce((n, a) => n + a.seconds, 0) / 60);

  // The same video element plays every act, so the first press lets the rest play with sound.
  const play = useCallback(
    (i: number) => {
      const v = film.current;
      if (!v) return;
      setAt(i);
      setEnded(false);
      setLeft(null);
      v.poster = poster(acts[i]);
      v.src = src(acts[i]);
      v.play().catch(() => {});
      title.current?.focus({ preventScroll: true });
    },
    [acts],
  );

  const start = (i: number) => {
    if (!box.current?.open) box.current?.showModal();
    setOpen(true);
    scroller.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    play(i);
  };

  const closed = () => {
    const v = film.current;
    v?.pause();
    v?.removeAttribute("src");
    v?.load();
    setOpen(false);
    setEnded(false);
    setLeft(null);
    document.documentElement.style.overflow = "";
    scroller.lenis?.start();
  };
  useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

  const finish = () => {
    const now = seen.includes(act.file) ? seen : [...seen, act.file];
    setSeen(now);
    try {
      localStorage.setItem(KEY, JSON.stringify(now));
    } catch {}
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setEnded(true);
    if (!last && !matchMedia("(prefers-reduced-motion: reduce)").matches) setLeft(WAIT);
  };

  useEffect(() => {
    if (ended) nextBtn.current?.focus({ preventScroll: true });
  }, [ended]);

  useEffect(() => {
    if (left === null) return;
    const t = setTimeout(() => (left <= 1 ? play(at + 1) : setLeft(left - 1)), 1000);
    return () => clearTimeout(t);
  }, [left, at, play]);

  return (
    <div className="gs">
      <div className="gs-bill">
        <a
          className="gs-poster"
          href={src(acts[resume])}
          onClick={(e) => {
            e.preventDefault();
            start(resume);
          }}
          aria-label={`Play: ${acts[resume].title}`}
        >
          <img src={poster(acts[resume])} alt="" width={720} height={1280} loading="lazy" decoding="async" />
          <span className="gs-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="40" height="40"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
          <Bulbs />
        </a>
        <div className="gs-copy">
          <p className="mark">{all ? "Take a bow" : count ? "Back to your seat" : `${acts.length} short acts. About ${minutes} minutes`}</p>
          <p className="gs-lead">
            {all
              ? "You have seen the whole show. Now you know what most people learn the hard way."
              : count
                ? `${count} of ${acts.length} watched. Next up: ${acts[resume].title}.`
                : "Watch these before you pack. Each one runs a minute or so, and each one saves you a bad day."}
          </p>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => start(resume)}>
            {all ? "Watch it again" : count ? `Continue: act ${resume + 1}` : "Start the show"} <Arrow />
          </button>
          <ol className="gs-acts">
            {acts.map((a, i) => (
              <li key={a.file}>
                <a
                  href={src(a)}
                  className={`gs-act${done(a) ? " is-done" : ""}${i === resume && !all ? " is-next" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    start(i);
                  }}
                >
                  <span className="gs-n" aria-hidden="true">{done(a) ? "\u2713" : i + 1}</span>
                  <span className="gs-t">
                    {a.title}
                    {done(a) && <span className="sr-only"> (watched)</span>}
                  </span>
                  <span className="gs-s">{clock(a.seconds)}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <dialog ref={box} className="gs-box band-night" aria-labelledby="gs-title" onClose={closed} data-lenis-prevent>
        {open && <img className="gs-glow" src={poster(act)} alt="" aria-hidden="true" />}
        <div className="gs-top">
          <ol className="gs-bar" aria-label="Acts">
            {acts.map((a, i) => (
              <li key={a.file}>
                <button type="button" className={`${done(a) ? "is-done" : ""}${i === at ? " is-on" : ""}`} aria-current={i === at ? "step" : undefined} aria-label={`Act ${i + 1}: ${a.title}${done(a) ? ", watched" : ""}`} onClick={() => play(i)} />
              </li>
            ))}
          </ol>
          <button type="button" className="gs-x" onClick={() => box.current?.close()}>
            Close
          </button>
        </div>

        <div className="gs-stage">
          <div className="gs-film">
            <video ref={film} controls playsInline preload="none" controlsList="nodownload" onEnded={finish} aria-label={act.title} hidden={ended} />
            {ended && (
              <div className="gs-card">
                <img src={poster(last ? act : acts[at + 1])} alt="" />
                <div className="gs-card-in">
                  {last ? (
                    <>
                      <p className="mark">Curtain call</p>
                      <p className="gs-card-t">{count === acts.length ? "You are ready for the show" : "That is the last act"}</p>
                      {count < acts.length ? (
                        <button ref={nextBtn} type="button" className="btn btn-primary" onClick={() => play(resume)}>
                          See what you missed
                        </button>
                      ) : (
                        <button ref={nextBtn} type="button" className="btn btn-primary" onClick={() => box.current?.close()}>
                          Read the full guide
                        </button>
                      )}
                      <Link href="/volunteer" className="btn btn-outline">Pick a volunteer shift</Link>
                      <Link href="/tickets" className="btn btn-outline">Get tickets</Link>
                    </>
                  ) : (
                    <>
                      <p className="mark">Next, act {at + 2}</p>
                      <p className="gs-card-t">{acts[at + 1].title}</p>
                      <button ref={nextBtn} type="button" className="btn btn-primary" onClick={() => play(at + 1)}>
                        {left === null ? "Play next" : `Playing in ${left}`}
                      </button>
                      {left !== null && (
                        <button type="button" className="btn btn-outline" onClick={() => setLeft(null)}>
                          Wait
                        </button>
                      )}
                    </>
                  )}
                  <button type="button" className="gs-again" onClick={() => play(at)}>
                    Watch this one again
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="gs-side">
            <p className="mark">
              Act {at + 1} of {acts.length}
            </p>
            <h3 className="gs-title" id="gs-title" ref={title} tabIndex={-1}>
              {act.title}
            </h3>
            <Flourish />
            <p className="gs-take">
              <strong>Remember:</strong> {act.takeaway}
            </p>
            {act.more && (
              <p>
                <Link href={act.more.href} className="link-arrow">
                  {act.more.label} <Arrow />
                </Link>
              </p>
            )}
            {!last && !ended && (
              <button type="button" className="gs-again gs-skip" onClick={() => play(at + 1)}>
                Skip to act {at + 2}: {acts[at + 1].title}
              </button>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
