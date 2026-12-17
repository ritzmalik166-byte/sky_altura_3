"use client";

import { useEffect, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";

const SLIDES = ["/desktop-images/hero-1.jpg", "/desktop-images/hero-2.jpg", "/desktop-images/hero-3.jpg"];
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
        {SLIDES.map((src, n) => (
          <ResponsiveImage key={`${src}-fill`} src={src} alt="" aria-hidden="true" className={`hero__fill ${n === i ? "is-active" : ""}`} />
        ))}
        {SLIDES.map((src, n) => (
          <ResponsiveImage
            key={src}
            src={src}
            alt=""
            className={n === i ? "is-active" : ""}
            fetchPriority={n === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <span className="hero__shade" aria-hidden="true" />
    </>
  );
}
