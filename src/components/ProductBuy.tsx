"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { checkoutState } from "@/lib/checkout";

/** Add-to-bag is a localStorage stub; it never creates an order. */
export function ProductBuy({ slug, name }: { slug: string; name: string }) {
  const { add } = useCart();
  const co = checkoutState();
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary flex-1 sm:flex-none" onClick={() => add(slug)} aria-label={`Add ${name} to bag`}>
          Add to bag
        </button>
        <Link href="/early-access" className="btn btn-berry flex-1 sm:flex-none">Reserve a plan</Link>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        {co.label}. Your bag is saved on this device only, and nothing is ordered or charged.
      </p>
    </div>
  );
}
