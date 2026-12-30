"use client";

import { useEffect, useRef } from "react";
import { gsap, moving } from "@/lib/show/gsap";
import { quad } from "@/lib/show/gl";
import { CURTAIN } from "@/lib/show/shaders";
import { stage } from "@/lib/show/sparks";

// The opening. Closed velvet on the first visit of a session, then it parts on
// the poster. A click, a key or a scroll opens it at once. The <head> script
// decides whether it plays, so nothing flashes before it.
export function OpeningCurtain() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !moving() || !html.hasAttribute("data-curtain")) return;
    const q = cv.current && quad(cv.current, CURTAIN, 1.25);
    const s = { open: 0, dim: 0.25 };
    const draw = (t: number) => q?.draw(t, { uOpen: s.open, uDim: s.dim, uHem: 1 });
    draw(0);
    el.classList.add("is-live");
    if (q) gsap.ticker.add(draw);
    const done = () => {
      gsap.ticker.remove(draw);
      html.removeAttribute("data-curtain");
    };
    const tl = gsap
      .timeline({ onComplete: done })
      .to(s, { dim: 1.15, duration: 0.55, ease: "power2.out" })
      .fromTo(".curtain-mark", { scale: 0.7, autoAlpha: 0, rotationY: -90 }, { scale: 1, autoAlpha: 1, rotationY: 0, duration: 0.7, ease: "back.out(1.7)" }, 0.1)
      .to(".curtain-mark", { scale: 1.6, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 1.25)
      .add("open", 1.4)
      .call(() => stage.sparks?.burst(innerWidth / 2, innerHeight * 0.55, 90, 620), undefined, "open+=0.15")
      .to(s, { open: 1, duration: 1.9, ease: "power2.inOut" }, "open")
      .call(() => void dispatchEvent(new Event("show:open")), undefined, "open+=0.35");
    if (!q) tl.to(el, { autoAlpha: 0, duration: 0.6 }, "open");
    const hurry = () => {
      if (tl.time() < 1.4) tl.play("open");
      tl.timeScale(1.8);
    };
    const evs = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    evs.forEach((e) => addEventListener(e, hurry, { once: true, passive: true }));
    try {
      sessionStorage.setItem("lb-curtain", "1");
    } catch {}
    return () => {
      evs.forEach((e) => removeEventListener(e, hurry));
      tl.kill();
      gsap.ticker.remove(draw);
    };
  }, []);

  return (
    <div className="curtain" ref={root} aria-hidden="true">
      <canvas ref={cv} />
      <img className="curtain-mark" src="/img/mark-profile-512.webp" width={900} height={1080} alt="" />
    </div>
  );
}

// The same velvet as a backdrop. Draws only while it is on screen.
export function Velvet() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const q = quad(c, CURTAIN, 1);
    if (!q) return;
    const draw = (t: number) => q.draw(t, { uOpen: 0, uDim: 0.8, uHem: 0 });
    if (!moving()) {
      draw(0);
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? gsap.ticker.add(draw) : gsap.ticker.remove(draw)));
    io.observe(c);
    return () => {
      io.disconnect();
      gsap.ticker.remove(draw);
    };
  }, []);
  return <canvas className="velvet" ref={cv} aria-hidden="true" />;
}
