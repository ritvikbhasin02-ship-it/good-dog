import type { Product } from "@/data/products";

/** Labelled slot where a real photo goes. No stock or real-person photography is shipped. */
export function ImageSlot({
  label,
  ratio = "4 / 3",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  // TODO_REAL_DATA: replace each ImageSlot with a real, rights-cleared photo + alt text
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`placeholder-slot ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span>
        Image placeholder
        <br />
        <span className="font-normal">{label}</span>
      </span>
    </div>
  );
}

/** Simple flat illustrations in the brand palette. Decorative: aria-hidden. */
export function ProductArt({ kind, className = "" }: { kind: Product["art"]; className?: string }) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true" focusable="false">
      <rect width="240" height="180" fill="var(--color-sand)" />
      <circle cx="190" cy="40" r="46" fill="var(--color-moss)" opacity="0.22" />
      <ellipse cx="120" cy="160" rx="82" ry="9" fill="var(--color-charcoal)" opacity="0.14" />
      {kind === "bag" && (
        <g>
          <path d="M72 32h96l8 122c0 5-4 8-9 8H73c-5 0-9-3-9-8z" fill="var(--color-teal)" />
          <path d="M72 32h96l-2 14H74z" fill="var(--color-charcoal)" opacity="0.35" />
          <rect x="84" y="66" width="72" height="56" rx="10" fill="var(--color-sand)" />
          <circle cx="120" cy="86" r="9" fill="var(--color-berry)" />
          <rect x="98" y="102" width="44" height="6" rx="3" fill="var(--color-teal)" />
          <rect x="106" y="112" width="28" height="4" rx="2" fill="var(--color-moss)" />
        </g>
      )}
      {kind === "tin" && (
        <g>
          <rect x="66" y="58" width="108" height="92" rx="8" fill="var(--color-teal)" />
          <ellipse cx="120" cy="58" rx="54" ry="12" fill="var(--color-moss)" />
          <ellipse cx="120" cy="58" rx="40" ry="8" fill="var(--color-sand)" opacity="0.55" />
          <rect x="82" y="84" width="76" height="44" rx="8" fill="var(--color-sand)" />
          <path d="M104 106c4-10 12-10 16 0 4-10 12-10 16 0-4 12-12 14-16 20-4-6-12-8-16-20z" fill="var(--color-berry)" />
        </g>
      )}
      {kind === "treat" && (
        <g>
          <rect x="74" y="44" width="92" height="108" rx="14" fill="var(--color-moss)" />
          <path d="M74 60h92" stroke="var(--color-sand)" strokeWidth="3" strokeDasharray="6 6" />
          <rect x="88" y="78" width="64" height="52" rx="10" fill="var(--color-sand)" />
          <path d="M104 112c-8-10 2-22 12-14 10-8 20 4 12 14l-12 12z" fill="var(--color-berry)" />
          <rect x="60" y="130" width="30" height="12" rx="6" fill="var(--color-teal)" transform="rotate(-24 75 136)" />
        </g>
      )}
      {kind === "kit" && (
        <g>
          <rect x="52" y="76" width="136" height="76" rx="12" fill="var(--color-teal)" />
          <rect x="52" y="76" width="136" height="18" rx="9" fill="var(--color-charcoal)" opacity="0.35" />
          <rect x="108" y="64" width="24" height="16" rx="6" fill="none" stroke="var(--color-charcoal)" strokeWidth="5" />
          <rect x="70" y="106" width="52" height="30" rx="8" fill="var(--color-sand)" />
          <rect x="132" y="106" width="40" height="30" rx="8" fill="var(--color-moss)" />
          <path d="M80 122h32M80 128h20" stroke="var(--color-teal)" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {kind === "lead" && (
        <g fill="none" strokeLinecap="round">
          <path d="M60 140c0-60 30-86 70-86s60 24 60 56" stroke="var(--color-teal)" strokeWidth="9" />
          <circle cx="190" cy="118" r="26" stroke="var(--color-berry)" strokeWidth="9" />
          <rect x="176" y="106" width="28" height="22" rx="5" fill="var(--color-charcoal)" stroke="none" />
          <path d="M60 140c-8 6-8 14 0 16" stroke="var(--color-moss)" strokeWidth="9" />
        </g>
      )}
    </svg>
  );
}

export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 440" className={className} aria-hidden="true" focusable="false">
      <circle cx="240" cy="220" r="200" fill="var(--color-moss)" opacity="0.2" />
      <circle cx="240" cy="220" r="150" fill="var(--color-teal)" />
      <g fill="var(--color-sand)">
        <ellipse cx="170" cy="190" rx="26" ry="36" transform="rotate(-18 170 190)" />
        <ellipse cx="310" cy="190" rx="26" ry="36" transform="rotate(18 310 190)" />
        <ellipse cx="212" cy="140" rx="24" ry="34" />
        <ellipse cx="268" cy="140" rx="24" ry="34" />
        <path d="M240 210c-52 0-92 46-92 86 0 34 28 46 54 46 22 0 28-10 38-10s16 10 38 10c26 0 54-12 54-46 0-40-40-86-92-86z" />
      </g>
      <path d="M240 330c-26-20-44-36-44-54 0-14 10-24 22-24 10 0 18 6 22 14 4-8 12-14 22-14 12 0 22 10 22 24 0 18-18 34-44 54z" fill="var(--color-berry)" transform="translate(0 -30) scale(1 1)" />
      <circle cx="82" cy="96" r="10" fill="var(--color-berry)" />
      <circle cx="408" cy="352" r="14" fill="var(--color-moss)" />
      <circle cx="420" cy="80" r="7" fill="var(--color-teal)" />
    </svg>
  );
}

export function Divider() {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="block h-6 w-full" aria-hidden="true" focusable="false">
      <path d="M0 20c100-24 200-24 300 0s200 24 300 0 200-24 300 0 200 24 300 0v20H0z" fill="var(--color-teal)" />
    </svg>
  );
}
