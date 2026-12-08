import Link from "next/link";
import { Logo } from "./Logo";
import { SubscribeForm } from "./SubscribeForm";
import { brand, socials, TRUST_URL, welfareLine } from "@/site.config";
import { categories } from "@/data/products";

const company = [
  { href: "/about", label: "About" },
  { href: "/mission", label: "Our mission" },
  { href: "/journal", label: "Journal" },
  { href: "/faq", label: "FAQ" },
];
const help = [
  { href: "/food", label: "Plan builder" },
  { href: "/early-access", label: "Reserve a plan" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow font-sans text-greige">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="link-u text-sm text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-teal-deep text-white">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm font-display text-2xl italic text-greige">{brand.tagline}</p>
            <div className="mt-8">
              <p className="eyebrow text-greige">Join the pack</p>
              <p className="mt-2 text-sm text-white/85">News when plans open. Nothing is ordered or charged.</p>
              <div className="mt-4 max-w-md">
                <SubscribeForm source="footer" dark button="Sign up" />
              </div>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <Column title="Shop" links={[{ href: "/shop", label: "All products" }, ...categories.map((c) => ({ href: `/shop#${c.id}`, label: c.label }))]} />
            <Column title="Good Dog" links={company} />
            <Column title="Help" links={help} />
          </nav>
        </div>

        <div className="mt-16 border-t border-white/25 pt-8">
          <p className="max-w-3xl font-display text-2xl leading-snug">
            {welfareLine()}{" "}
            {TRUST_URL ? (
              <a href={TRUST_URL} rel="noopener" className="link-u">Good Dog is part of a family of brands. Our welfare share is planned for Aangan, our sister trust.</a>
            ) : (
              <span>Good Dog is part of a family of brands. Our welfare share is planned for Aangan, our sister trust.</span>
            )}
          </p>
          <div className="mt-10 flex flex-col gap-4 text-sm text-greige md:flex-row md:items-center md:justify-between">
            <p>&copy; {brand.year} {brand.name}. General information only, not veterinary advice.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social">
              {socials.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} rel="noopener" className="link-u text-white">{s.name}</a>
                  ) : (
                    <span>{s.name} (coming soon)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
