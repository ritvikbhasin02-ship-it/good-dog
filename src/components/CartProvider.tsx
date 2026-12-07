"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";

/**
 * Bag state is a client-side stub persisted in localStorage. It never creates
 * an order: checkout stays disabled (see src/lib/checkout.ts).
 */
export type CartLine = { slug: string; qty: number };

const KEY = "gooddog-bag-v1";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; lines: CartLine[] } = { raw: "__unread__", lines: EMPTY };

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    const lines = data.filter(
      (l): l is CartLine =>
        !!l && typeof l.slug === "string" && Number.isInteger(l.qty) && l.qty > 0,
    );
    return lines.length ? lines : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): CartLine[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    /* storage unavailable */
  }
  if (raw === cache.raw) return cache.lines;
  cache = { raw, lines: parse(raw) };
  return cache.lines;
}

function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function write(lines: CartLine[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

type CartCtx = {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);

  const add = useCallback((slug: string) => {
    const current = getSnapshot();
    const found = current.find((l) => l.slug === slug);
    write(
      found
        ? current.map((l) => (l === found ? { ...l, qty: Math.min(l.qty + 1, 9) } : l))
        : [...current, { slug, qty: 1 }],
    );
    setOpen(true);
  }, []);
  const setQty = useCallback((slug: string, qty: number) => {
    const current = getSnapshot();
    write(
      qty <= 0
        ? current.filter((l) => l.slug !== slug)
        : current.map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, 9) } : l)),
    );
  }, []);
  const remove = useCallback((slug: string) => setQty(slug, 0), [setQty]);

  const value = useMemo<CartCtx>(
    () => ({ lines, count: lines.reduce((n, l) => n + l.qty, 0), open, setOpen, add, setQty, remove }),
    [lines, open, add, setQty, remove],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
