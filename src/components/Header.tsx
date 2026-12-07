import Link from "next/link";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { nav, reserveCta } from "@/site.config";

export function Header() {
  return (
    <header className="relative border-b border-charcoal/15 bg-sand">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label="Good Dog, home" className="rounded-lg">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 text-base font-medium">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="underline-offset-4 hover:text-berry hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={reserveCta.href} className="btn btn-berry hidden md:inline-flex">
          {reserveCta.label}
        </Link>
        <MobileNav items={nav} cta={reserveCta} />
      </div>
    </header>
  );
}
