"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, SplitText, moving } from "@/lib/show/gsap";
import { Sparks, stage } from "@/lib/show/sparks";

export const scroller: { lenis: Lenis | null } = { lenis: null };

// Everything that runs on every public page: smooth scroll, embers, the fuse
// that burns along the top as you read, the iris that opens each page, ticket
// tearing, and the reveals for shared blocks.
export function Show() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fuse = useRef<HTMLDivElement>(null);
  const iris = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const path = usePathname();

  useEffect(() => {
    if (!moving() || !canvas.current) return;
    const sparks = new Sparks(canvas.current);
    stage.sparks = sparks;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
    scroller.lenis = lenis;
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      sparks.wind = Math.max(-500, Math.min(900, l.velocity * 22));
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // A torn ticket throws sparks from where it was pressed.
    const press = (e: PointerEvent) => {
      const b = (e.target as Element).closest?.(".btn, .hero-title .gl");
      if (b) sparks.burst(e.clientX, e.clientY);
    };
    addEventListener("pointerdown", press);
    // A <details> opening changes the page height under every trigger.
    let t = 0;
    const toggled = () => {
      clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    document.addEventListener("toggle", toggled, true);
    return () => {
      removeEventListener("pointerdown", press);
      document.removeEventListener("toggle", toggled, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      sparks.destroy();
      stage.sparks = null;
      scroller.lenis = null;
    };
  }, []);

  useEffect(() => {
    const nav = document.querySelector(".nav");
    const onScroll = () => nav?.classList.toggle("is-solid", scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!moving()) return;
    const isFirst = first.current;
    first.current = false;
    if (!isFirst && !location.hash) scroller.lenis?.scrollTo(0, { immediate: true, force: true });

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      // The iris: a spotlight opening on the page.
      if (!(isFirst && document.documentElement.hasAttribute("data-curtain"))) {
        gsap.fromTo(iris.current, { "--r": "0%", autoAlpha: 1 }, { "--r": "120%", duration: 0.9, ease: "power3.inOut", onComplete: () => void gsap.set(iris.current, { autoAlpha: 0 }) });
      }

      gsap.fromTo(fuse.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // Embers thin out once someone is reading an inner page.
      const s = stage.sparks;
      if (s) {
        s.density = 1;
        if (path !== "/")
          ScrollTrigger.create({ start: 0, end: () => innerHeight * 0.9, onUpdate: (t) => void (s.density = 1 - t.progress * 0.9) });
      }

      // Big words: letters drop on hinges like a sign being hung, then catch light.
      document.querySelectorAll<HTMLElement>("#main .h1, #main .big, #main .poster-title, #main .band-head .h2, #main .folds-head .h2").forEach((el) => {
        if (el.closest("[data-own]")) return;
        const split = new SplitText(el, { type: "words,chars", charsClass: "ch", wordsClass: "wd" });
        splits.push(split);
        el.classList.add("is-split");
        const head = el.classList.contains("h1");
        gsap.from(split.chars, {
          rotationX: -100,
          opacity: 0,
          filter: "brightness(3)",
          transformOrigin: "50% 0%",
          duration: head ? 1 : 0.8,
          ease: "back.out(2)",
          stagger: { amount: head ? 0.45 : 0.4, from: "center" },
          delay: head ? 0.25 : 0,
          scrollTrigger: head ? undefined : { trigger: el, start: "top 86%" },
        });
      });

      // Page heads: the photo pushes in and sinks as you leave.
      gsap.utils.toArray<HTMLElement>(".page-head.has-img").forEach((el) => {
        const img = el.querySelector("picture img");
        gsap.fromTo(img, { scale: 1.22 }, { scale: 1.08, duration: 2.2, ease: "power3.out" });
        gsap.to(el.querySelector("picture"), { yPercent: 16, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      });

      // Photos open like an iris.
      gsap.utils.toArray<HTMLElement>(".band-img img, .photo-row img, .gallery img").forEach((el) => {
        gsap.fromTo(el, { clipPath: "circle(8% at 50% 50%)", scale: 1.15 }, { clipPath: "circle(76% at 50% 50%)", scale: 1, duration: 1.3, ease: "power3.inOut", clearProps: "clipPath,transform", scrollTrigger: { trigger: el.closest("figure"), start: "top 82%" } });
      });

      // The essentials light up one line at a time as they pass the middle.
      gsap.utils.toArray<HTMLElement>(".essentials li").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.28 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 62%", scrub: true } });
      });

      gsap.utils.toArray<SVGElement>("#main .flourish").forEach((el) => {
        gsap.from(el, { scaleX: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } });
      });

      // Cards and rungs are dealt.
      gsap.utils.toArray<HTMLElement>(".cards, .ladder").forEach((el) => {
        gsap.from(el.children, { rotationY: -70, rotationZ: -5, x: -50, opacity: 0, transformPerspective: 900, transformOrigin: "0 100%", duration: 0.8, ease: "back.out(1.5)", stagger: 0.09, clearProps: "all", scrollTrigger: { trigger: el, start: "top 84%" } });
      });
    });

    const later = setTimeout(() => ScrollTrigger.refresh(), 900);
    return () => {
      clearTimeout(later);
      ctx.revert();
      splits.forEach((x) => x.revert());
    };
  }, [path]);

  return (
    <>
      <canvas className="embers" ref={canvas} aria-hidden="true" />
      <div className="fuse" aria-hidden="true">
        <div ref={fuse} />
      </div>
      <div className="iris" ref={iris} aria-hidden="true" />
    </>
  );
}
