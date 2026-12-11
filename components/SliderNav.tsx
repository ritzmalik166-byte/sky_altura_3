"use client";

import { Arrow } from "./Icons";

/* Must mirror the pillars media query in globals.css and Motion.tsx */
export const PILLARS_PINNED = "(min-width: 901px) and (min-height: 600px)";

type LenisLike = { scrollTo(target: number, opts?: Record<string, unknown>): void };

const scrollToY = (y: number) => {
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
};

const pageTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

function Buttons({
  tone = "light",
  label,
  onStep,
  prevDisabled,
  nextDisabled,
}: {
  tone?: "light" | "dark";
  label: string;
  onStep: (dir: 1 | -1) => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
}) {
  return (
    <div className="snav" role="group" aria-label={label}>
      <button
        type="button"
        className={`arrow-btn arrow-btn--${tone}`}
        aria-label="Previous"
        disabled={prevDisabled}
        onClick={() => onStep(-1)}
      >
        <Arrow flip />
      </button>
      <button
        type="button"
        className={`arrow-btn arrow-btn--${tone}`}
        aria-label="Next"
        disabled={nextDisabled}
        onClick={() => onStep(1)}
      >
        <Arrow />
      </button>
    </div>
  );
}

/* Amenities row: swipes the row on touch layouts, drives the held scroll on desktop */
export function PillarsNav() {
  const step = (dir: 1 | -1) => {
    const pillars = document.querySelector<HTMLElement>(".pillars");
    const track = document.querySelector<HTMLElement>(".pillars__track");
    const card = track?.querySelector<HTMLElement>(".pillar");
    if (!pillars || !track || !card) return;
    const w = card.getBoundingClientRect().width;
    if (!window.matchMedia(PILLARS_PINNED).matches) {
      track.scrollBy({ left: dir * w, behavior: "smooth" });
      return;
    }
    const top = pageTop(pillars);
    const end = top + pillars.offsetHeight - window.innerHeight;
    scrollToY(Math.min(end, Math.max(top, window.scrollY + dir * w)));
  };
  return <Buttons tone="dark" label="Browse amenities" onStep={step} />;
}

/* Design thinking: steps the held section to the previous / next question */
export function SigNav({ total }: { total: number }) {
  const step = (dir: 1 | -1) => {
    const sig = document.querySelector<HTMLElement>(".sig");
    if (!sig || total < 2) return;
    const cur = Number(sig.querySelector(".sig__cur")?.textContent || 1) - 1;
    const next = Math.min(total - 1, Math.max(0, cur + dir));
    const range = sig.offsetHeight - window.innerHeight;
    scrollToY(pageTop(sig) + (range * next) / (total - 1));
  };
  return <Buttons label="Browse the questions" onStep={step} />;
}

/* A day at ALTURA: moves to the previous / next moment */
export function DayNav({ index, total }: { index: number; total: number }) {
  const step = (dir: 1 | -1) => {
    const vs = document.querySelector<HTMLElement>(".vs");
    const panel = vs?.querySelector<HTMLElement>(".vs__panel");
    if (!vs || !panel) return;
    scrollToY(pageTop(vs) + (index + dir) * panel.offsetHeight);
  };
  return (
    <Buttons
      label="Browse the day"
      onStep={step}
      prevDisabled={index === 0}
      nextDisabled={index === total - 1}
    />
  );
}
