"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

export function MobileNav({ items, cta }: { items: readonly Item[]; cta: Item }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={btn}
        type="button"
        className="btn btn-ghost"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-0 right-0 top-full z-40 border-b border-charcoal/20 bg-paper px-5 pb-5 pt-2 shadow-lg"
        >
          <ul className="flex flex-col">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-charcoal/10 py-3 text-lg font-medium"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} onClick={() => setOpen(false)} className="btn btn-berry mt-4 w-full">
            {cta.label}
          </Link>
        </nav>
      )}
    </div>
  );
}
