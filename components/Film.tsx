"use client";

import { useEffect, useState } from "react";
import { Disc } from "./Icons";
import ResponsiveImage from "./ResponsiveImage";

// Drop the approved film into /public and set its path here, e.g. "/film.mp4".
const FILM_SRC = "";

export default function Film() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="film__stage" data-grow>
        <button className="film__media" onClick={() => setOpen(true)} aria-label="Play the film" data-follow>
          <ResponsiveImage src="/desktop-images/film.jpg" alt="" loading="lazy" />
          <span className="shade" aria-hidden="true" />
          <span className="tag">Artistic Image · Poster frame from the corporate film</span>
          <Disc label="Play" />
        </button>
      </div>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="The film">
          <button className="modal__close" onClick={() => setOpen(false)} autoFocus>
            Close
          </button>
          <div className="modal__frame">
            {FILM_SRC ? (
              <video src={FILM_SRC} poster="/desktop-images/film.jpg" controls autoPlay playsInline />
            ) : (
              <>
                <img src="/desktop-images/film.jpg" alt="" />
                <p className="modal__note">[Corporate film to be added once approved.]</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
