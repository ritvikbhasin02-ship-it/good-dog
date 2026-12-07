"use client";

import Link from "next/link";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import { products, categories, formatPrice, categoryLabel } from "@/data/products";
import { useDialog } from "./useDialog";

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const [q, setQ] = useState("");
  const close = useCallback(() => onClose(), [onClose]);
  useDialog(ref, close);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return products.filter((p) =>
      [p.name, p.blurb, p.lifeStage, p.format, categoryLabel(p.category)].some((f) => f.toLowerCase().includes(term)),
    );
  }, [q]);

  return (
    <div className="fixed inset-0 z-[60]">
      <button type="button" aria-label="Close search" tabIndex={-1} onClick={close} className="fade-in absolute inset-0 cursor-default bg-ink/50" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search" className="fade-in absolute inset-x-0 top-0 bg-white shadow-2xl">
        <div className="wrap py-8">
          <div className="flex items-center justify-between">
            <label htmlFor={`${id}-q`} className="eyebrow text-berry">Search Good Dog</label>
            <button type="button" onClick={close} className="eyebrow link-u">Close</button>
          </div>
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Puppy, salmon, treats, lead..."
            autoComplete="off"
            className="mt-4 w-full border-0 border-b-2 border-ink bg-transparent py-3 font-display text-3xl text-teal placeholder:text-ink-soft md:text-5xl"
          />
          <div className="mt-6 min-h-24" aria-live="polite">
            {q.trim().length >= 2 && results.length === 0 && (
              <p className="text-ink-soft">Nothing matches &ldquo;{q}&rdquo;. Try food, treats, puppy or senior.</p>
            )}
            {results.length > 0 && (
              <ul className="grid gap-x-8 md:grid-cols-2">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/shop/${p.slug}`} onClick={close} className="flex items-baseline justify-between gap-4 border-b border-greige py-3 hover:text-teal">
                      <span className="font-display text-xl font-semibold">{p.name}</span>
                      <span className="shrink-0 text-sm text-ink-soft">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {q.trim().length < 2 && (
              <div>
                <p className="eyebrow text-ink-soft">Browse</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {categories.map((c) => (
                    <li key={c.id}>
                      <Link href={`/shop#${c.id}`} onClick={close} className="btn btn-ghost">{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
