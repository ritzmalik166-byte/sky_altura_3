"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons";

type Errors = Partial<Record<"name" | "mobile" | "consent", string>>;

const CONFIGS = ["[Configuration 1]", "[Configuration 2]", "[Configuration 3]"];

/* Custom dropdown: a button + listbox with full keyboard support, backed by a hidden input */
function Dropdown({ name, label, placeholder, options }: { name: string; label: string; placeholder: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [cursor, setCursor] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (v: string) => {
    setValue(v);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setCursor((c) => (c + step + options.length) % options.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(options[cursor]);
    }
  };

  return (
    <div className={`field dd ${open ? "is-open" : ""}`} ref={ref}>
      <span id={`${name}-label`}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        className="dd__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${name}-label`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
      >
        <span className={value ? "" : "is-placeholder"}>{value || placeholder}</span>
        <i aria-hidden="true" />
      </button>
      <ul className="dd__list" role="listbox" aria-labelledby={`${name}-label`} data-lenis-prevent>
        {options.map((o, i) => (
          <li
            key={o}
            role="option"
            aria-selected={o === value}
            className={`${i === cursor ? "is-cursor" : ""} ${o === value ? "is-selected" : ""}`}
            onMouseEnter={() => setCursor(i)}
            onClick={() => pick(o)}
          >
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function EnquireForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(data.get("name") || "").trim()) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(String(data.get("mobile") || "").replace(/\s/g, "")))
      next.mobile = "Enter a valid 10-digit mobile number.";
    if (!data.get("consent")) next.consent = "Please confirm you agree to be contacted.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: send `data` to the CRM / lead endpoint once it is confirmed.
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form form--sent" role="status">
        <p className="eyebrow eyebrow--bronze">
          <span className="eyebrow__line" aria-hidden="true" />
          Thank you
        </p>
        <h3>We have your details.</h3>
        <p>Someone from the SKYA team will call you at a time that suits you.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate data-clip>
      <label className={`field ${errors.name ? "has-error" : ""}`}>
        <span>Full name</span>
        <input name="name" type="text" placeholder="Your name" autoComplete="name" />
        {errors.name && <em>{errors.name}</em>}
      </label>

      <label className={`field ${errors.mobile ? "has-error" : ""}`}>
        <span>Mobile number</span>
        <span className="field__row">
          <b>+91</b>
          <input
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="10-digit mobile"
            autoComplete="tel-national"
          />
        </span>
        {errors.mobile && <em>{errors.mobile}</em>}
      </label>

      <Dropdown
        name="configuration"
        label="Preferred configuration"
        placeholder="Select a configuration"
        options={CONFIGS}
      />

      <div className="field__pair">
        <label className="field">
          <span>Email (optional)</span>
          <input name="email" type="email" placeholder="you@email.com" autoComplete="email" />
        </label>
        <label className="field">
          <span>Best time to call (optional)</span>
          <input name="time" type="text" placeholder="Any time" />
        </label>
      </div>

      <label className={`consent ${errors.consent ? "has-error" : ""}`}>
        <input type="checkbox" name="consent" />
        <span className="consent__box" aria-hidden="true" />
        <span>
          I agree to be contacted by SKYA about SKYA ALTURA by call, SMS or WhatsApp. [Consent
          wording to be reviewed under the DPDP Act.]
        </span>
      </label>
      {errors.consent && <em className="form__error">{errors.consent}</em>}

      <button type="submit" className="btn btn--dark btn--block">
        <span>Book a conversation</span>
        <Arrow />
      </button>
    </form>
  );
}
