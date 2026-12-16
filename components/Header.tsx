"use client";

import { useEffect, useState } from "react";
import { Arrow } from "./Icons";

const LINKS = [
  { href: "#thought", label: "The Project", img: "/desktop-images/hero-2.jpg" },
  { href: "#about", label: "About SKYA", img: "/desktop-images/cat-1.jpg" },
  { href: "#amenities", label: "Amenities", img: "/desktop-images/amen-1.jpg" },
  { href: "#day", label: "A Day at ALTURA", img: "/desktop-images/day-1.jpg" },
  { href: "#design", label: "Design Thinking", img: "/desktop-images/sig-1.jpg" },
  { href: "#residences", label: "Residences", img: "/desktop-images/cat-2.jpg" },
  { href: "#location", label: "Location", img: "/desktop-images/cta.jpg" },
];

type LenisLike = {
  stop(): void;
  start(): void;
  scrollTo(target: string, opts?: Record<string, unknown>): void;
};

const getLenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

export default function Header() {
  const [state, setState] = useState<"top" | "sticky" | "hidden">("top");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);

  // Hides on the way down, returns solid on the way up, transparent at the top
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 70) setState("top");
      else if (Math.abs(y - last) > 4) setState(y < last ? "sticky" : "hidden");
      last = Math.max(y, 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!document.documentElement.classList.contains("is-ready")) return;
    if (open) getLenis()?.stop();
    else getLenis()?.start();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(href, { duration: 1.4, force: true });
      else document.querySelector(href)?.scrollIntoView();
    }, 420);
  };

  const tab = open ? 0 : -1;

  return (
    <>
      <header className={`header is-${state}`}>
        <div className="header__inner">
          <a href="#top" className="logo" aria-label="SKYA ALTURA, back to top">
            <span className="logo__word">ALTURA</span>
            <span className="logo__sub">BY SKYA · THOUGHTFULLY BUILT</span>
          </a>

          <div className="header__right" data-head>
            <a href="#enquire" className="btn btn--gold header__cta">
              <span>Enquire</span>
              <Arrow />
            </a>
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen(true)}
            >
              <span>Menu</span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${open ? "is-open" : ""}`} id="drawer" aria-hidden={!open}>
        <button
          className="drawer__scrim"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
        <div className="drawer__preview" aria-hidden="true">
          {LINKS.map((l, i) => (
            <img key={l.href} src={l.img} alt="" loading="lazy" className={i === preview ? "is-active" : ""} />
          ))}
          <p className="drawer__caption">
            <span>0{preview + 1}</span>
            {LINKS[preview].label}
          </p>
        </div>

        <div className="drawer__panel" data-lenis-prevent>
          <div className="drawer__top">
            <span className="drawer__label">Menu</span>
            <button className="drawer__close" onClick={() => setOpen(false)} tabIndex={tab}>
              <span>Close</span>
              <i aria-hidden="true" />
            </button>
          </div>

          <nav className="drawer__links" aria-label="Primary">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                tabIndex={tab}
                className={i === preview ? "is-active" : ""}
                style={{ "--d": `${0.28 + i * 0.06}s` } as React.CSSProperties}
                onMouseEnter={() => setPreview(i)}
                onFocus={() => setPreview(i)}
                onClick={(e) => go(e, l.href)}
              >
                <em>0{i + 1}</em>
                <span>{l.label}</span>
                <Arrow />
              </a>
            ))}
          </nav>

          <div className="drawer__foot">
            <p>
              <a href="#enquire" tabIndex={tab} onClick={(e) => go(e, "#enquire")}>
                [Phone]
              </a>
              <a href="#top" tabIndex={tab} onClick={(e) => go(e, "#top")}>
                Instagram
              </a>
              <a href="#top" tabIndex={tab} onClick={(e) => go(e, "#top")}>
                LinkedIn
              </a>
            </p>
            <a
              href="#enquire"
              className="btn btn--green"
              tabIndex={tab}
              onClick={(e) => go(e, "#enquire")}
            >
              <span>Book a conversation</span>
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
