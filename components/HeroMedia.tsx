"use client";

import { useEffect, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";

/* Each banner says which phone / tablet crops exist and how they sit on screen.
   "cover" fills the screen; "contain" shows the whole banner on the blurred backdrop, so its wording is never cut.
   Phones and tablets fall back to the desktop banner, shown whole, until their own crop is added. */
type Fit = "cover" | "contain";
type Slide = { src: string; mobile: Fit | false; tablet: Fit | false };

const SLIDES: Slide[] = [
  // Final phone and tablet banners supplied. Tablet files are square, matching the square hero on upright tablets.
  { src: "/desktop-images/hero-1.jpg", mobile: "cover", tablet: "cover" },
  // Tablet banner supplied; no phone banner yet, so phones show the desktop banner whole
  { src: "/desktop-images/hero-2.jpg", mobile: "cover", tablet: "cover" },
  { src: "/desktop-images/hero-3.jpg", mobile: "cover", tablet: "cover" },
];

// Phones and tablets with no crop of their own show the desktop banner whole
const fitClass = (s: Slide) => `fit-m-${s.mobile || "contain"} fit-t-${s.tablet || "contain"}`;
const INTERVAL = 6000;

/* Full-bleed hero banners that cross-fade on their own, starting once the loader has finished */
export default function HeroMedia() {
  const [i, setI] = useState(0);

  useEffect(() => {
    let timer: number | undefined;
    const start = () => {
      timer = window.setInterval(() => setI((v) => (v + 1) % SLIDES.length), INTERVAL);
    };
    const root = document.documentElement;
    if (root.classList.contains("is-ready")) {
      start();
      return () => window.clearInterval(timer);
    }
    const watch = new MutationObserver(() => {
      if (!root.classList.contains("is-ready")) return;
      watch.disconnect();
      start();
    });
    watch.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      watch.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <>
      <div className="hero__media">
        {SLIDES.map((s, n) => (
          <ResponsiveImage
            key={`${s.src}-fill`}
            src={s.src}
            mobile={!!s.mobile}
            tablet={!!s.tablet}
            alt=""
            aria-hidden="true"
            className={`hero__fill ${n === i ? "is-active" : ""}`}
          />
        ))}
        {SLIDES.map((s, n) => (
          <ResponsiveImage
            key={s.src}
            src={s.src}
            mobile={!!s.mobile}
            tablet={!!s.tablet}
            alt=""
            className={`${fitClass(s)} ${n === i ? "is-active" : ""}`}
            fetchPriority={n === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <span className="hero__shade" aria-hidden="true" />
    </>
  );
}
