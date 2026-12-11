export function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className="arrow"
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Eyebrow({
  children,
  tone = "bronze",
}: {
  children: React.ReactNode;
  tone?: "bronze" | "gold";
}) {
  return (
    <p className={`eyebrow eyebrow--${tone}`} data-rise>
      <span className="eyebrow__line" aria-hidden="true" />
      {children}
    </p>
  );
}

/* The sand disc: follows the cursor over its parent on desktop, sits still on touch */
export function Disc({ label = "Play" }: { label?: string }) {
  return (
    <span className="disc" aria-hidden="true">
      <span>{label}</span>
    </span>
  );
}
