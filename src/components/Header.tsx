"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { useCart } from "./CartProvider";
import { SearchDialog } from "./SearchDialog";
import { nav, reserveCta } from "@/site.config";

const mobileExtra = [{ href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { count, setOpen } = useCart();
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-greige bg-white/95 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <Link href="/" aria-label="Good Dog, home" className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="link-u text-[0.95rem] font-medium text-ink hover:text-teal">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button type="button" aria-label="Search" onClick={() => setSearch(true)} className="rounded-full p-2.5 text-ink hover:bg-mist">
              <Icon name="search" />
            </button>
            <button
              type="button"
              aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
              onClick={() => setOpen(true)}
              className="relative rounded-full p-2.5 text-ink hover:bg-mist"
            >
              <Icon name="bag" />
              {count > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-berry px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <Link href={reserveCta.href} className="btn btn-primary ml-2 hidden !min-h-10 !py-1.5 xl:inline-flex">
              {reserveCta.label}
            </Link>
            <button
              type="button"
              className="btn btn-ghost ml-1 !min-h-10 !px-4 !py-1 lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {menu && (
          <nav id="mobile-nav" aria-label="Mobile" className="max-h-[80vh] overflow-y-auto border-t border-greige bg-white pb-6 lg:hidden">
            <ul className="wrap flex flex-col">
              {[...nav, ...mobileExtra].map((item) => (
                <li key={item.href} className="border-b border-greige">
                  <Link href={item.href} onClick={() => setMenu(false)} className="block py-3.5 font-display text-2xl text-teal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="wrap mt-6">
              <Link href={reserveCta.href} onClick={() => setMenu(false)} className="btn btn-berry w-full">
                {reserveCta.label}
              </Link>
            </div>
          </nav>
        )}
      </header>
      {search && <SearchDialog onClose={() => setSearch(false)} />}
    </>
  );
}
