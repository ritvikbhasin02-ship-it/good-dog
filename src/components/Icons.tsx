const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export type IconName = "search" | "bag" | "leaf" | "heart" | "bowl" | "paw" | "check" | "truck" | "tag";

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg {...base} className={className}>
      {name === "search" && (<><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>)}
      {name === "bag" && (<><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 016 0V8" /></>)}
      {name === "leaf" && (<><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" /><path d="M5 19c3-4 6-6 9-8" /></>)}
      {name === "heart" && <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />}
      {name === "bowl" && (<><path d="M3 11h18a8 8 0 01-8 8h-2a8 8 0 01-8-8z" /><path d="M8 7c0-1.5 1.5-1.5 1.5-3M13 7c0-1.5 1.5-1.5 1.5-3" /></>)}
      {name === "paw" && (<><circle cx="7" cy="10" r="1.8" /><circle cx="12" cy="7" r="1.8" /><circle cx="17" cy="10" r="1.8" /><path d="M12 12c-3 0-5 2.5-5 4.5 0 1.5 1.2 2 2.5 2 1 0 1.5-.6 2.5-.6s1.5.6 2.5.6c1.3 0 2.5-.5 2.5-2C17 14.500 15 12 12 12z" /></>)}
      {name === "check" && <path d="M5 12.5l4.5 4.5L19 7.500" />}
      {name === "truck" && (<><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7" cy="17.500" r="1.800" /><circle cx="17" cy="17.500" r="1.800" /></>)}
      {name === "tag" && (<><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.500" cy="8.500" r="1" /></>)}
    </svg>
  );
}
