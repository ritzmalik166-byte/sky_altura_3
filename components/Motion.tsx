"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

const HIDDEN = "inset(100% 0% 0% 0%)";
const SHOWN = "inset(0% 0% 0% 0%)";

/*
  Sections that "hold" while you scroll (pillars, signature, day slider) use CSS position: sticky,
  not ScrollTrigger pinning. Pinning inserts spacer elements that shift everything below, which is
  what made the animations further down the page fire at the wrong scroll position before.
*/
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const $ = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) =>
      Array.from(p.querySelectorAll<T>(s));
    const one = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) => p.querySelector<T>(s);

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.classList.add("is-loading");

    /* ── Smooth scroll, driven by the GSAP ticker ── */
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, anchors: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const off: (() => void)[] = [];
    const on = (el: Element | Window, type: string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(type, fn as EventListener, opts);
      off.push(() => el.removeEventListener(type, fn as EventListener, opts));
    };

    const ready = () => {
      root.classList.remove("is-loading");
      root.classList.add("is-ready");
      if (!root.classList.contains("menu-open")) lenis.start();
    };

    let ctx: gsap.Context | undefined;
    let mm: gsap.MatchMedia | undefined;
    let dead = false;

    const build = () => {
      const loader = one(".loader");
      const headLogo = one(".header .logo");

      if (reduced) {
        gsap.set(loader, { display: "none" });
        ready();
        return;
      }

      /* ───────── Loader ───────── */
      const logo = one(".loader__logo")!;
      const bars = one(".loader__bars")!;
      const flight = () => {
        const f = logo.getBoundingClientRect();
        const t = headLogo!.getBoundingClientRect();
        return { x: t.left - f.left, y: t.top - f.top, s: t.width / f.width };
      };
      const land = (first: gsap.TweenVars) => [
        { ...first, filter: "blur(0px)", opacity: 1, duration: 0.82, ease: "power3.out" },
        { xPercent: 0, yPercent: 0, scaleX: 1, scaleY: 1, duration: 0.14, ease: "sine.inOut" },
      ];
      // Each bar leaves the stack and stretches into the line of the logo it becomes
      const morph = () => {
        const word = one(".logo__word", logo)!.getBoundingClientRect();
        const sub = one(".logo__sub", logo)!.getBoundingClientRect();
        const gap = { left: word.left, top: (word.bottom + sub.top) / 2, width: word.width * 0.4, height: 1 };
        const pairs: [HTMLElement, { left: number; top: number; width: number; height: number }][] = [
          [one(".lbar--top", bars)!, word],
          [one(".lbar-mid", bars)!, gap],
          [one(".lbar--bot", bars)!, sub],
        ];
        const from = pairs.map(([el]) => el.getBoundingClientRect());
        pairs.forEach(([el, to], i) => {
          const f = from[i];
          gsap.set(el, { position: "fixed", left: f.left, top: f.top, width: f.width, height: f.height, margin: 0 });
          gsap.to(el, { left: to.left, top: to.top, width: to.width, height: to.height, duration: 0.85, ease: "power2.inOut" });
          gsap.to(el, { opacity: 0, duration: 0.35, delay: 0.55, ease: "power1.out" });
        });
      };

      gsap.set([headLogo, "[data-head]"], { autoAlpha: 0 });
      gsap.set(".hero__media", { scale: 1.2 });
      gsap.set(".hero .mask__in", { yPercent: 110 });
      gsap.set("[data-hero]", { opacity: 0, y: 40, filter: "blur(8px)" });
      gsap.set(".lbar--l", { xPercent: -1400, scaleX: 1.5, filter: "blur(6px)", opacity: 0.5 });
      gsap.set(".lbar--r", { xPercent: 1400, scaleX: 1.5, filter: "blur(6px)", opacity: 0.5 });
      gsap.set(".lbar--top", { yPercent: -4500, scaleY: 1.8, filter: "blur(6px)", opacity: 0.5 });
      gsap.set(".lbar--bot", { yPercent: 4500, scaleY: 1.8, filter: "blur(6px)", opacity: 0.5 });
      gsap.set(logo.children, { opacity: 0 });
      gsap.set([logo, bars], { visibility: "visible" });

      gsap
        .timeline({ delay: 0.2 })
        .to(".lbar--l", { keyframes: land({ xPercent: 2.5, scaleX: 0.985 }) }, 0)
        .to(".lbar--r", { keyframes: land({ xPercent: -2.5, scaleX: 0.985 }) }, 0)
        .to(".lbar--top", { keyframes: land({ yPercent: 3, scaleY: 0.97 }) }, 1.3)
        .to(".lbar--bot", { keyframes: land({ yPercent: -3, scaleY: 0.97 }) }, 1.3)
        .addLabel("morph", "+=0.5")
        .add(morph, "morph")
        .to(logo.children, { opacity: 1, duration: 0.6, ease: "power1.out", stagger: 0.08 }, "morph+=0.4")
        .addLabel("fly", "morph+=1.35")
        .to(logo, { x: () => flight().x, y: () => flight().y, scale: () => flight().s, duration: 0.95, ease: "power3.inOut" }, "fly")
        .to(".loader__bg", { opacity: 0, duration: 1.1, ease: "power1.out" }, "fly+=0.22")
        .to(".hero__media", { scale: 1, duration: 2.2, ease: "power3.out" }, "fly+=0.2")
        .to(".hero .mask__in", { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 }, "fly+=0.6")
        .to(
          "[data-hero]",
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger: 0.12, clearProps: "filter" },
          "fly+=0.8"
        )
        .set(headLogo, { autoAlpha: 1 }, "fly+=0.95")
        .set(loader, { display: "none" }, "fly+=1.35")
        .to("[data-head]", { autoAlpha: 1, duration: 0.6 }, "fly+=0.9")
        .add(ready, "fly+=0.95");

      /* ───────── Headings: lines rise out of a mask ───────── */
      $("[data-lines]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      /* ───────── Statements: words brighten as they are read ───────── */
      $("[data-words]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", wordsClass: "word" });
        gsap.fromTo(
          split.words,
          { opacity: 0.15 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } }
        );
      });

      /* ───────── Blur-rise for copy, labels, buttons ───────── */
      const rise = $("[data-rise]");
      gsap.set(rise, { opacity: 0, y: 40, filter: "blur(8px)" });
      // Groups reveal from their container, so items at the very end of the page still get their turn
      $("[data-rise-group]").forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: 40,
          filter: "blur(8px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "filter,transform",
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });
      ScrollTrigger.batch(rise, {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "filter,transform",
          }),
      });

      /* ───────── Pictures and panels wipe open from the bottom edge ───────── */
      $("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: HIDDEN },
          { clipPath: SHOWN, duration: 1.25, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 86%", once: true } }
        );
      });

      /* ───────── Pictures drift inside their frames ───────── */
      $("[data-parallax]").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      /* ───────── Rules draw across, dividers draw down ───────── */
      $("[data-line]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
      });
      $(".impact__grid, .footer__grid, .pillars__track").forEach((group) => {
        gsap.fromTo(
          $(".vline, .pillar__line", group),
          { scaleY: 0 },
          { scaleY: 1, duration: 1.2, ease: "power3.inOut", stagger: 0.12, scrollTrigger: { trigger: group, start: "top 85%", once: true } }
        );
      });

      /* ───────── Plans and the map are drawn, then their markers appear ───────── */
      $<SVGSVGElement>("svg[data-draw]").forEach((svg) => {
        const strokes = $<SVGGeometryElement>(".draw", svg);
        strokes.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        const marks = $(".pop, .plan__labels", svg);
        gsap.set(marks, { opacity: 0 });
        gsap
          .timeline({ scrollTrigger: { trigger: svg, start: "top 75%", once: true } })
          .to(strokes, { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut", stagger: 0.07 }, 0.3)
          .to(marks, { opacity: 1, duration: 0.6, stagger: 0.1 }, "-=0.7");
      });

      /* ───────── Film still grows to full width ───────── */
      $("[data-grow]").forEach((el) => {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 92%", end: "top 22%", scrub: true } })
          .fromTo(el, { clipPath: "inset(10% 16% 10% 16%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          .fromTo($("img", el), { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
      });

      /* ───────── Pillars: cards rise in, then the row travels sideways while the section holds ───────── */
      const pillars = one(".pillars");
      const track = one(".pillars__track");
      if (pillars && track) {
        gsap.from($(".pillar__img, .pillar__foot", track), {
          opacity: 0,
          y: 50,
          filter: "blur(6px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "filter",
          scrollTrigger: { trigger: track, start: "top 85%", once: true },
        });
        mm = gsap.matchMedia();
        mm.add("(min-width: 901px)", () => {
          let travel = 0;
          const size = () => {
            travel = Math.max(0, track.scrollWidth - window.innerWidth);
            pillars.style.height = `${window.innerHeight + travel}px`;
          };
          size();
          ScrollTrigger.addEventListener("refreshInit", size);
          gsap.to(track, {
            x: () => -travel,
            ease: "none",
            scrollTrigger: { trigger: pillars, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
          });
          return () => {
            ScrollTrigger.removeEventListener("refreshInit", size);
            pillars.style.height = "";
          };
        });
      }

      /* ───────── Signature: background wipes, title and card step with it ───────── */
      const sig = one(".sig");
      if (sig) {
        const bgs = $(".sig__bg", sig);
        const steps = $("[data-step]", sig);
        const cur = one(".sig__cur", sig);
        let active = 0;
        const setStep = (i: number) => {
          if (i === active) return;
          active = i;
          steps.forEach((el) => el.classList.toggle("is-active", Number(el.dataset.step) === i));
          if (cur) cur.textContent = String(i + 1);
        };
        gsap.set(bgs.slice(1), { clipPath: HIDDEN });
        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: sig,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => setStep(Math.min(bgs.length - 1, Math.round(self.progress * (bgs.length - 1)))),
          },
        });
        bgs.slice(1).forEach((bg, i) => {
          tl.to(bg, { clipPath: SHOWN }, i).fromTo($("img", bg), { scale: 1.2 }, { scale: 1 }, i);
        });
        gsap.from($(".sig__copy > *, .sig__card", sig), {
          opacity: 0,
          y: 50,
          filter: "blur(8px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: "filter,transform",
          scrollTrigger: { trigger: sig, start: "top 45%", once: true },
        });
      }

      /* ───────── Day slider: each picture settles as its panel arrives ───────── */
      $(".vs__panel").forEach((panel) => {
        gsap.fromTo(
          $(":scope > img", panel),
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } }
        );
      });
    };

    /* ───────── The sand disc follows the cursor over the film still ───────── */
    if (fine && !reduced) {
      $("[data-follow]").forEach((wrap) => {
        const disc = wrap.querySelector<HTMLElement>(".disc");
        if (!disc) return;
        wrap.classList.add("is-follow");
        gsap.set(disc, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0 });
        const xTo = gsap.quickTo(disc, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(disc, "y", { duration: 0.5, ease: "power3" });
        const at = (e: MouseEvent) => {
          const r = wrap.getBoundingClientRect();
          return { x: e.clientX - r.left, y: e.clientY - r.top };
        };
        on(wrap, "mouseenter", (e: MouseEvent) => {
          gsap.set(disc, at(e));
          gsap.to(disc, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
        });
        on(wrap, "mousemove", (e: MouseEvent) => {
          const p = at(e);
          xTo(p.x);
          yTo(p.y);
        });
        on(wrap, "mouseleave", () => gsap.to(disc, { scale: 0.4, opacity: 0, duration: 0.4, ease: "power2.out" }));
      });
    }

    /* Wait for the display font so the logo is measured at its final size */
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]).then(() => {
      if (dead) return;
      ctx = gsap.context(build);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    on(window, "load", () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      dead = true;
      mm?.revert();
      ctx?.revert();
      off.forEach((fn) => fn());
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove("is-ready", "is-loading");
    };
  }, []);

  return null;
}
