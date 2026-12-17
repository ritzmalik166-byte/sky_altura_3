"use client";

import { useState } from "react";
import { Arrow } from "./Icons";

const DECISIONS = [
  "Living: Light and comfort in everyday living",
  "Kitchen: A layout that supports everyday routines",
  "Bedrooms: Personal space and privacy",
];

const MARKERS = [
  { x: 113, y: 53 },
  { x: 301, y: 115 },
  { x: 218, y: 173 },
];

const ZONES = [
  { x: 12, y: 13, w: 204, h: 173 },
  { x: 220, y: 13, w: 290, h: 130 },
  { x: 220, y: 147, w: 142, h: 196 },
];

export default function AnnotatedPlan() {
  const [active, setActive] = useState(0);

  return (
    <div className="plan" data-clip>
      <div className="plan__copy">
        {/* <p className="eyebrow eyebrow--gold">
          <span className="eyebrow__line" aria-hidden="true" />
          Annotated plan
        </p> */}
        <h3 className="plan__title">
          Every Space Has a Reason
        </h3>
        <p className="plan__hint">Tap a marker to discover the thinking behind the layout.</p>
        <ol className="plan__list">
          {DECISIONS.map((d, i) => (
            <li key={d}>
              <button
                className={i === active ? "is-active" : ""}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="plan__num">{i + 1}</span>
                <span>{d}</span>
              </button>
            </li>
          ))}
        </ol>
        <a href="#residences" className="link link--light">
          <span>Explore the details</span>
          <Arrow />
        </a>
      </div>

      <div className="plan__figure">
        <svg viewBox="0 0 522 372" data-draw role="img" aria-label="Illustrative annotated floor plan">
          {ZONES.map((z, i) => (
            <rect
              key={i}
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              className={`plan__zone ${i === active ? "is-active" : ""}`}
            />
          ))}
          <g fill="none" stroke="#1e3a2f">
            <rect className="draw" x="9" y="10" width="504" height="336" strokeWidth="5" />
            <g strokeWidth="2.5">
              <path className="draw" d="M218 10V145" />
              <path className="draw" d="M218 200V346" />
              <path className="draw" d="M9 188H145" />
              <path className="draw" d="M177 188H218" />
              <path className="draw" d="M218 145H290a22 12 0 0 1 45 0H513" />
              <path className="draw" d="M364 145V346" />
            </g>
          </g>
          <g className="plan__labels">
            <text className="lbl" x="51" y="107">LIVING</text>
            <text className="lbl" x="255" y="86">KITCHEN</text>
            <text className="lbl" x="386" y="86">DECK</text>
            <text className="lbl" x="51" y="274">BEDROOM 1</text>
            <text className="lbl" x="255" y="253">BEDROOM 2</text>
            <text className="lbl" x="401" y="253">BATH</text>
            <text className="lbl lbl--note" x="513" y="366" textAnchor="end">
              ILLUSTRATIVE, NOT TO SCALE
            </text>
          </g>
          {MARKERS.map((m, i) => (
            <g
              key={i}
              className={`plan__marker pop ${i === active ? "is-active" : ""}`}
              transform={`translate(${m.x} ${m.y})`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              role="button"
              tabIndex={0}
              aria-label={`Decision ${i + 1}`}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(i)}
            >
              <circle r="34" fill="transparent" />
              <circle className="plan__ring" r="25" />
              <circle className="plan__pulse" r="16" />
              <circle className="plan__dot" r="16" />
              <text y="4.5" textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
