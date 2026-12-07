export function PawMark({ className = "h-9 w-9", tone = "teal" }: { className?: string; tone?: "teal" | "light" }) {
  const bg = tone === "teal" ? "var(--color-teal)" : "var(--color-white)";
  const fg = tone === "teal" ? "var(--color-white)" : "var(--color-teal)";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill={bg} />
      <g fill={fg}>
        <ellipse cx="20" cy="26" rx="5.5" ry="7.5" transform="rotate(-15 20 26)" />
        <ellipse cx="44" cy="26" rx="5.5" ry="7.5" transform="rotate(15 44 26)" />
        <ellipse cx="29" cy="17" rx="5" ry="7" />
        <ellipse cx="35" cy="17" rx="5" ry="7" />
        <path d="M32 29c-8 0-14 7-14 13 0 5 4 7 8 7 3 0 4-1.5 6-1.5s3 1.5 6 1.5c4 0 8-2 8-7 0-6-6-13-14-13z" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "teal" }: { tone?: "teal" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <PawMark tone={tone} />
      <span className={`font-display text-[1.7rem] font-bold tracking-tight ${tone === "teal" ? "text-teal" : "text-white"}`}>
        Good Dog
      </span>
    </span>
  );
}
