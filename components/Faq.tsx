"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    q: "What configurations are available at SKYA ALTURA?",
    a: "SKYA ALTURA offers exquisite 3 & 4 BHK residences. Connect with our team to learn more about the available configurations and residence details.",
  },
  // Placeholder: replace with the official registration number and authority website before launch
  { q: "What is the RERA registration number?", a: "[Awaiting official project registration number and authority website.]" },
  // Placeholder: replace with the approved possession timeline before launch
  { q: "When is possession expected?", a: "[Awaiting the approved possession timeline as stated in the project documentation.]" },
  {
    q: "How is pricing shared?",
    a: "Our team can guide you through the applicable pricing, residence configurations and availability to help you explore your options.",
  },
  {
    q: "How do I arrange a conversation with the team?",
    a: "Share your contact details through the enquiry form, or connect with our team via phone or WhatsApp. A representative will assist you with further information.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq__list" data-rise-group>
      {QUESTIONS.map(({ q, a }, i) => {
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
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
