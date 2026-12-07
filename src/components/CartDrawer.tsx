"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { useCart } from "./CartProvider";
import { useDialog } from "./useDialog";
import { products, formatPrice, type Product } from "@/data/products";
import { ImageFill } from "./ImageFill";
import { checkoutState } from "@/lib/checkout";

export function CartDrawer({ imageMap }: { imageMap: Record<string, boolean> }) {
  const { open } = useCart();
  return open ? <DrawerBody imageMap={imageMap} /> : null;
}

function DrawerBody({ imageMap }: { imageMap: Record<string, boolean> }) {
  const { lines, setOpen, setQty, remove } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), [setOpen]);
  useDialog(ref, close);

  const items = lines
    .map((l) => ({ line: l, product: products.find((p) => p.slug === l.slug) }))
    .filter((x): x is { line: (typeof lines)[number]; product: Product } => !!x.product);
  const subtotal = items.reduce((n, x) => n + x.product.price * x.line.qty, 0);
  const co = checkoutState();

  return (
    <div className="fixed inset-0 z-[60]">
      <button type="button" aria-label="Close bag" tabIndex={-1} onClick={close} className="fade-in absolute inset-0 cursor-default bg-ink/50" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className="drawer-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-greige px-6 py-5">
          <h2 className="text-3xl text-teal">Your bag</h2>
          <button type="button" onClick={close} className="eyebrow link-u text-ink">Close</button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl text-teal">Your bag is empty</p>
            <p className="mt-3 text-ink-soft">
              Ordering is not open yet. Browse the range, or reserve a plan and we will tell you first.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/shop" onClick={close} className="btn btn-primary">Shop the range</Link>
              <Link href="/early-access" onClick={close} className="btn btn-ghost">Reserve a plan</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-greige overflow-y-auto px-6">
              {items.map(({ line, product }) => (
                <li key={line.slug} className="flex gap-4 py-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-greige">
                    <ImageFill src={product.image} alt={product.name} exists={!!imageMap[product.slug]} sizes="96px" showLabel={false} />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/shop/${product.slug}`} onClick={close} className="font-display text-lg font-semibold text-teal">
                      {product.name}
                    </Link>
                    <p className="text-sm text-ink-soft">{formatPrice(product.price)} / {product.unit} (sample)</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-ink">
                        <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => setQty(line.slug, line.qty - 1)} className="h-9 w-9 rounded-full hover:bg-mist">&minus;</button>
                        <span className="w-8 text-center text-sm" aria-live="polite">{line.qty}</span>
                        <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => setQty(line.slug, line.qty + 1)} className="h-9 w-9 rounded-full hover:bg-mist">+</button>
                      </div>
                      <button type="button" onClick={() => remove(line.slug)} className="link-u text-sm">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-greige px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Sample subtotal</span>
                <span className="font-display text-2xl text-teal">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                Checkout is not open yet and nothing is charged. Your bag is saved on this device only.
              </p>
              <button type="button" disabled aria-disabled="true" className="btn mt-4 w-full">{co.label}</button>
              <Link href="/early-access" onClick={close} className="btn btn-ghost mt-3 w-full">Reserve a plan instead</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
