/**
 * Single source of truth for brand, palette, flags and site mode.
 * Content lives in src/data/*.ts. Secrets live in env (see .env.example).
 */

export type SiteMode = "preview" | "prelaunch" | "live";

function parseMode(v: string | undefined): SiteMode {
  return v === "prelaunch" || v === "live" || v === "preview" ? v : "preview";
}

export const SITE_MODE: SiteMode = parseMode(process.env.NEXT_PUBLIC_SITE_MODE);

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

/** Cross-link to the welfare family / trust site. */
export const TRUST_URL: string | undefined =
  process.env.NEXT_PUBLIC_TRUST_URL || undefined;

export const GA_ID: string | undefined =
  process.env.NEXT_PUBLIC_GA_ID || undefined;

/**
 * Share of every order set aside for dog rescue and welfare work.
 * TODO_REAL_DATA: confirm the real percentage (null = not confirmed yet).
 * While null, the UI says "A share" and never prints a number.
 */
export const WELFARE_PERCENT: number | null = null; // TODO_REAL_DATA: real welfare % (e.g. 5)

export const brand = {
  name: "Good Dog",
  tagline: "Kind food for good dogs.",
  description:
    "Good Dog is dog nutrition and everyday care with a mission on every pack. A share of every order funds dog rescue and welfare.",
  meaning: "Good Dog means kindness.",
  // TODO_REAL_DATA: legal entity name, registered address and company number
  legalName: "Good Dog (legal entity to be confirmed)",
  // TODO_REAL_DATA: real contact email
  contactEmail: "hello@example.com",
  // TODO_REAL_DATA: real social profile URLs for Organization JSON-LD sameAs
  sameAs: [] as string[],
  currency: "GBP",
  currencySymbol: "£",
  year: 2026,
} as const;

/** Brand palette. Mirrors the @theme tokens in src/app/globals.css. No orange/amber. */
export const palette = {
  teal: "#0F4C5C",
  sand: "#F3E9DC",
  moss: "#5C7A4E",
  berry: "#8C2F39",
  charcoal: "#1F2A2E",
} as const;

export const flags = {
  /** Live checkout is never enabled in this build. See src/lib/checkout.ts. */
  checkoutEnabled: false,
  showPreviewRibbon: SITE_MODE === "preview",
  showSampleLabels: SITE_MODE === "preview",
  /** Search engines are blocked in preview only. */
  noindex: SITE_MODE === "preview",
  /** Accept sign-ups at /api/subscribe (still needs SUBSCRIBE_ENDPOINT). */
  signupsAllowed: SITE_MODE !== "preview",
} as const;

export function welfareLine(): string {
  return WELFARE_PERCENT === null
    ? "A share of every order funds dog rescue and welfare."
    : `${WELFARE_PERCENT}% of every order funds dog rescue and welfare.`;
}

export function welfareShort(): string {
  return WELFARE_PERCENT === null ? "A share of every order" : `${WELFARE_PERCENT}% of every order`;
}

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/food", label: "Food & plans" },
  { href: "/mission", label: "Our mission" },
  { href: "/journal", label: "Journal" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const reserveCta = { href: "/early-access", label: "Reserve a plan" } as const;
