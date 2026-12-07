import Link from "next/link";
import { Logo } from "./Logo";
import { nav, brand, TRUST_URL, welfareLine } from "@/site.config";

export function Footer() {
  return (
    <footer className="on-dark mt-20 bg-charcoal text-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-sand px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm text-lg font-display">{brand.tagline}</p>
          <p className="mt-3 max-w-sm text-sm">{welfareLine()}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="underline underline-offset-4 hover:no-underline">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/early-access" className="underline underline-offset-4">Reserve a plan</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="text-base font-semibold">Legal</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/privacy" className="underline underline-offset-4">Privacy</Link></li>
            <li><Link href="/terms" className="underline underline-offset-4">Terms</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-sand/25">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            Good Dog is part of a family of brands that fund welfare work.
            {TRUST_URL && (
              <>
                {" "}
                <a href={TRUST_URL} rel="noopener" className="font-semibold underline underline-offset-4">
                  Meet the welfare family
                </a>
                .
              </>
            )}
          </p>
          <p>© {brand.year} {brand.name}. General information only, not veterinary advice.</p>
        </div>
      </div>
    </footer>
  );
}
