"use client";

import { useState } from "react";

const QUESTIONS = [
  "What configurations are available at SKYA ALTURA?",
  "What is the RERA registration number?",
  "When is possession expected?",
  "How is pricing shared?",
  "How do I arrange a conversation with the team?",
];

const ANSWER =
  "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq__list" data-rise-group>
      {QUESTIONS.map((q, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={q}>
            <h3>
              <button
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__panel" id={`faq-${i}`} role="region">
              <div>
                <p>{ANSWER}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
