"use client";

import { useState } from "react";
import { Arrow } from "./Icons";

const SLIDES = ["/desktop-images/hero-1.jpg", "/desktop-images/hero-2.jpg", "/desktop-images/hero-3.jpg"];

/* Full-bleed hero media with a player bar: pause / play, position and a progress line */
export default function HeroMedia() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const pad = (n: number) => String(n).padStart(2, "0");
  const step = (dir: number) => setI((v) => (v + dir + SLIDES.length) % SLIDES.length);

  return (
    <>
      <div className="hero__media">
        {SLIDES.map((src, n) => (
          <img key={`${src}-fill`} src={src} alt="" aria-hidden="true" className={`hero__fill ${n === i ? "is-active" : ""}`} />
        ))}
        {SLIDES.map((src, n) => (
          <img
            key={src}
            src={src}
            alt=""
            className={n === i ? "is-active" : ""}
            fetchPriority={n === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <span className="hero__shade" aria-hidden="true" />

      <div className={`player ${playing ? "" : "is-paused"}`} data-hero>
        <button className="player__toggle" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          {playing ? (
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M2 0v14M10 0v14" stroke="currentColor" strokeWidth="2" />
            </svg>
          ) : (
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M1 0v14l11-7z" fill="currentColor" />
            </svg>
          )}
        </button>
        <span className="player__time">
          {pad(i + 1)} / {pad(SLIDES.length)}
        </span>
        <span className="player__bar" aria-hidden="true">
          <i key={i} onAnimationEnd={() => step(1)} />
        </span>
        <span className="player__nav">
          <button onClick={() => step(-1)} aria-label="Previous slide">
            <Arrow flip />
          </button>
          <button onClick={() => step(1)} aria-label="Next slide">
            <Arrow />
          </button>
        </span>
      </div>
    </>
  );
}
