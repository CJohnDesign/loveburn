"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, moving, useGSAP } from "@/lib/show/gsap";
import { quad } from "@/lib/show/gl";
import { BILL } from "@/lib/show/shaders";
import { stage } from "@/lib/show/sparks";
import { scroller } from "@/components/show/show";

// Directs the home page. The markup is plain server HTML in page.tsx and reads
// in order with no script; this only moves it.
export function HomeShow({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (!el || !moving()) return;
      const $ = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!;
      const off: (() => void)[] = [];

      /* ---- The bill ---- */
      const cv = $<HTMLCanvasElement>(".bill-gl");
      const v = { burn: 0, zoom: 1.0, mx: 0, my: 0, on: true };
      const q = quad(cv, BILL, 1.5);
      if (q) {
        const img = new Image();
        img.src = "/img/hero-art-1600.webp";
        const h = () => (innerWidth < innerHeight ? 0.64 : 0.7);
        const draw = (t: number) => {
          if (v.on) q.draw(t, { uBurn: v.burn, uZoom: v.zoom, uH: h(), uMouse: [v.mx, v.my] });
        };
        let dead = false;
        img.decode().then(() => {
          if (dead) return;
          q.texture(img);
          draw(gsap.ticker.time);
          cv.classList.add("is-on");
          $(".bill").classList.add("has-gl");
          gsap.ticker.add(draw);
        }).catch(() => {});
        off.push(() => {
          dead = true;
          gsap.ticker.remove(draw);
        });
      }

      // The lettering drops in when the curtain parts, or right away without one.
      const enter = contextSafe!(() => {
        gsap
          .timeline()
          .from(".gl-in", { yPercent: -140, rotationX: 110, opacity: 0, transformOrigin: "50% 0%", duration: 1.1, ease: "back.out(1.6)", stagger: { each: 0.055, from: "center" } })
          .from(".hero-mark", { yPercent: -120, opacity: 0, duration: 0.9, ease: "bounce.out" }, 0.1)
          .from(".hero-over, .hero-line span", { letterSpacing: "1.2em", opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 0.45)
          .from(".hero-foot > *", { y: 60, opacity: 0, duration: 0.8, ease: "back.out(1.4)", stagger: 0.08, clearProps: "transform,opacity" }, 0.7)
          .fromTo(".gl-in", { "--sheen": "-60%" }, { "--sheen": "160%", duration: 1.3, ease: "power2.inOut", stagger: 0.05 }, 1.0);
      });
      if (document.documentElement.hasAttribute("data-curtain")) {
        gsap.set(".bill-text", { autoAlpha: 0 });
        const go = () => {
          gsap.set(".bill-text", { autoAlpha: 1 });
          enter();
        };
        addEventListener("show:open", go, { once: true });
        off.push(() => removeEventListener("show:open", go));
      } else enter();
      const sheen = gsap.fromTo(".gl-in", { "--sheen": "-60%" }, { "--sheen": "160%", duration: 1.6, ease: "power2.inOut", stagger: 0.06, repeat: -1, repeatDelay: 5, delay: 6 });
      off.push(() => sheen.kill());

      const mx = gsap.quickTo(v, "mx", { duration: 0.9, ease: "power3" });
      const my = gsap.quickTo(v, "my", { duration: 0.9, ease: "power3" });
      const tx = gsap.quickTo(".bill-tilt", "rotationY", { duration: 0.9, ease: "power3" });
      const ty = gsap.quickTo(".bill-tilt", "rotationX", { duration: 0.9, ease: "power3" });
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const x = (e.clientX / innerWidth) * 2 - 1;
        const y = (e.clientY / innerHeight) * 2 - 1;
        mx(-x);
        my(y);
        tx(x * 7);
        ty(-y * 5);
      };
      addEventListener("pointermove", move);
      off.push(() => removeEventListener("pointermove", move));

      // Scroll: the letters blow apart, we push in on the heart, it burns
      // through, and the fire spinner is standing behind it.
      const glyphs = gsap.utils.toArray<HTMLElement>(".gl");
      const mid = (glyphs.length - 1) / 2;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".act-open",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (t) => {
            const gone = t.progress > 0.56;
            v.on = !gone;
            $(".bill").style.visibility = gone ? "hidden" : "";
          },
        },
      });
      tl.to(v, { zoom: 2.5, duration: 0.56, ease: "power1.in" }, 0)
        .to(".hero-foot", { yPercent: 60, autoAlpha: 0, duration: 0.1 }, 0.02)
        .to(".hero-top-rest", { yPercent: -80, autoAlpha: 0, duration: 0.12 }, 0.03)
        .to(glyphs, { x: (i) => (i - mid) * innerWidth * 0.13, y: (i) => -Math.abs(i - mid) * 40 + innerHeight * 0.1, z: 500, rotation: (i) => (i - mid) * 14, autoAlpha: 0, duration: 0.24, ease: "power2.in" }, 0.05)
        .to(v, { burn: 1, duration: 0.36, ease: "power1.inOut" }, 0.2)
        .fromTo(".spin-photo", { scale: 1.7, rotation: -14 }, { scale: 1.12, rotation: 5, duration: 0.8 }, 0.2)
        .to(".spin-dim", { opacity: 0.58, duration: 0.14 }, 0.5)
        .from(".what .script", { yPercent: 80, autoAlpha: 0, duration: 0.05 }, 0.52);
      gsap.utils.toArray<HTMLElement>(".slam").forEach((line, i) => {
        tl.from(line, { scale: 3.4, autoAlpha: 0, rotation: i % 2 ? 7 : -7, duration: 0.075, ease: "power3.in" }, 0.56 + i * 0.085);
        tl.fromTo(".what-in", { x: 0 }, { keyframes: { x: [0, -9, 7, -4, 0] }, duration: 0.02, immediateRender: false }, 0.635 + i * 0.085);
      });
      tl.from(".what-end", { y: 40, autoAlpha: 0, duration: 0.06 }, 0.84).to({}, { duration: 0.1 }, 0.9);

      // Tabbing to the button behind the poster scrolls to where it shows.
      const focus = () => {
        const a = $(".act-open");
        if (tl.scrollTrigger!.progress < 0.85) scroller.lenis?.scrollTo(a.offsetTop + (a.offsetHeight - innerHeight) * 0.95, { immediate: true });
      };
      $(".what").addEventListener("focusin", focus);
      off.push(() => el.querySelector(".what")?.removeEventListener("focusin", focus));

      /* ---- Tickets: the poster swings on its ropes, the sign switches on ---- */
      gsap.fromTo(".hang", { rotation: 16, yPercent: -45 }, { rotation: 0, yPercent: 0, duration: 2.6, ease: "elastic.out(1,0.32)", scrollTrigger: { trigger: ".tix", start: "top 55%" } });
      gsap.to(".hang", { rotation: -1.6, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3 });
      gsap.from(".sign", { rotationX: -80, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 0%", duration: 1.3, ease: "back.out(1.5)", scrollTrigger: { trigger: ".sign", start: "top 82%" } });
      gsap.from(".sign-lit", { opacity: 0.12, duration: 0.09, repeat: 5, repeatRefresh: true, ease: "steps(1)", stagger: 0.1, scrollTrigger: { trigger: ".sign", start: "top 60%" } });

      /* ---- Take part: a parade that crosses the stage ---- */
      const act = $(".parade");
      const track = $(".parade-track");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const size = () => act.style.setProperty("--run", `${dist()}px`);
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      off.push(() => ScrollTrigger.removeEventListener("refreshInit", size));
      const run = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: act, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".float").forEach((f) => {
        gsap.fromTo(f.querySelector("img"), { xPercent: -9 }, { xPercent: 9, ease: "none", scrollTrigger: { trigger: f, containerAnimation: run, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(f.querySelector(".tile-label"), { x: 160, rotation: 5 }, { x: 0, rotation: 0, ease: "power2.out", scrollTrigger: { trigger: f, containerAnimation: run, start: "left 96%", end: "left 35%", scrub: true } });
      });
      const seek = (e: FocusEvent) => {
        const f = (e.target as Element).closest<HTMLElement>(".float");
        if (!f || !f.querySelector(":focus-visible")) return;
        const x = f.parentElement!.offsetLeft - innerWidth * 0.15;
        scroller.lenis?.scrollTo(act.offsetTop + Math.max(0, Math.min(dist(), x)), { immediate: true });
      };
      act.addEventListener("focusin", seek);
      off.push(() => act.removeEventListener("focusin", seek));

      /* ---- The movie: the screen tips up and fills the room ---- */
      gsap.fromTo(".screen", { scale: 0.55, rotationX: 38, transformPerspective: 1200 }, { scale: 1, rotationX: 0, ease: "none", scrollTrigger: { trigger: ".screen", start: "top 98%", end: "top 24%", scrub: 0.4 } });

      /* ---- The guide: fireworks over the bay ---- */
      gsap.fromTo(".sky img", { scale: 1.5 }, { scale: 1.02, transformOrigin: "42% 35%", ease: "none", scrollTrigger: { trigger: ".sky", start: "top bottom", end: "bottom bottom", scrub: true } });
      let timer = 0;
      const boom = () => {
        const s = stage.sparks;
        if (s && !document.hidden) s.burst(innerWidth * (0.12 + Math.random() * 0.76), innerHeight * (0.1 + Math.random() * 0.32), 80, 480, (Math.random() * 6) | 0);
        timer = window.setTimeout(boom, 500 + Math.random() * 900);
      };
      ScrollTrigger.create({ trigger: ".sky", start: "top 45%", end: "bottom 40%", onToggle: (t) => (t.isActive ? boom() : clearTimeout(timer)) });
      off.push(() => clearTimeout(timer));

      return () => off.forEach((f) => f());
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
