"use client";

import { useEffect, useRef, useState } from "react";

// A third-party frame (Airtable directory, Google map, YouTube) that costs
// nothing until it is on screen: the iframe is created when the box scrolls
// into view or the visitor presses the button. The link out always works,
// with or without scripts.
export function Embed({ src, title, open, height = 640, ratio }: { src: string; title: string; open: string; height?: number; ratio?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || on) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) setOn(true);
      },
      { rootMargin: "0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);

  return (
    <div className="embed">
      <div className="embed-box" ref={box} style={ratio ? { aspectRatio: ratio } : { height }}>
        {on ? (
          <iframe src={src} title={title} loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" className="embed-load" onClick={() => setOn(true)}>
            Show: {title}
          </button>
        )}
      </div>
      <p className="embed-out">
        <a href={open} rel="noopener" className="ext">
          Open in its own tab
        </a>
      </p>
    </div>
  );
}
