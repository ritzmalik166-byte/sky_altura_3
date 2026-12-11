"use client";

import { useState } from "react";
import { Arrow } from "./Icons";

const CONFIGS = [1, 2, 3].map((n) => ({
  name: `[Configuration ${n}]`,
  carpet: "[Carpet area] sq ft",
  layout: "[e.g. 3 BHK + study]",
  outdoor: "[Balcony or deck area]",
  price: "[On request]",
  line: "[One verified line on what makes this layout work for daily life.]",
}));

export default function Residences() {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const c = CONFIGS[i];

  return (
    <>
      <div className="res__head">
        <h2 className="h2" data-lines>
          Homes Planned Around How You Live.
        </h2>
        <div className="tabs" role="tablist" aria-label="Configurations" data-rise>
          {CONFIGS.map((cfg, n) => (
            <button
              key={cfg.name}
              role="tab"
              aria-selected={n === i}
              className={`tab ${n === i ? "is-active" : ""}`}
              onClick={() => setI(n)}
            >
              {cfg.name}
            </button>
          ))}
        </div>
      </div>

      <div className="res__body">
        <div className={`res__plan ${zoom ? "is-zoom" : ""}`} data-clip>
          <svg viewBox="0 0 660 520" data-draw role="img" aria-label="Artist's impression of the floor plan">
            <rect className="res__deck" x="460" y="80" width="110" height="110" />
            <g fill="none" stroke="#1e3a2f">
              <rect className="draw" x="70" y="60" width="520" height="400" strokeWidth="6" />
              <g strokeWidth="2.5">
                <path className="draw" d="M270 60V230" />
                <path className="draw" d="M270 290V460" />
                <path className="draw" d="M70 270H210a20 9 0 0 0 40 0H270" />
                <path className="draw" d="M270 220H360a30 30 0 0 1 60 0H590" />
                <path className="draw" d="M440 220V460" />
                <path className="draw" d="M440 350H590" />
              </g>
              <g strokeWidth="1" stroke="#3b3b36">
                <rect className="draw" x="100" y="110" width="120" height="70" />
                <rect className="draw" x="310" y="90" width="40" height="100" />
                <rect className="draw" x="120" y="340" width="90" height="90" />
                <rect className="draw" x="310" y="350" width="80" height="80" />
                <circle className="draw" cx="520" cy="405" r="18" />
              </g>
            </g>
            <g className="plan__labels">
              <text className="lbl" x="100" y="230">LIVING + DINING</text>
              <text className="lbl" x="285" y="214">KITCHEN</text>
              <text className="lbl" x="475" y="150">DECK</text>
              <text className="lbl" x="455" y="260">MASTER</text>
              <text className="lbl" x="100" y="310">BEDROOM 1</text>
              <text className="lbl" x="285" y="322">BEDROOM 2</text>
              <text className="lbl" x="455" y="385">BATH</text>
            </g>
          </svg>
          <span className="chip chip--sand res__chip">Artist’s impression</span>
          <button
            className="res__zoom"
            aria-label={zoom ? "Zoom out of plan" : "Zoom into plan"}
            aria-pressed={zoom}
            onClick={() => setZoom((z) => !z)}
           
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="m12 12 4.5 4.5M5 7.5h5" stroke="currentColor" strokeWidth="1.5" />
              {!zoom && <path d="M7.5 5v5" stroke="currentColor" strokeWidth="1.5" />}
            </svg>
          </button>
        </div>

        <div className="res__info" key={i}>
          <h3 className="res__name">{c.name}</h3>
          <dl className="specs">
            <div>
              <dt>Carpet area</dt>
              <dd>{c.carpet}</dd>
            </div>
            <div>
              <dt>Layout</dt>
              <dd>{c.layout}</dd>
            </div>
            <div>
              <dt>Outdoor space</dt>
              <dd>{c.outdoor}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{c.price}</dd>
            </div>
          </dl>
          <p className="res__line">{c.line}</p>
          <a href="#enquire" className="btn btn--dark">
            <span>Request detailed plans</span>
            <Arrow />
          </a>
        </div>
      </div>
    </>
  );
}
