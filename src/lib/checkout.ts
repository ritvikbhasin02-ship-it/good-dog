/**
 * Checkout + subscription stub. Nothing here ever takes money or claims an order.
 *
 * Providers (Stripe / Shopify / Razorpay) and SUBSCRIPTION billing are each
 * guarded by env vars. Until real adapters are written AND the env is set AND the
 * site is in `live` mode, every function returns { ok: false, reason: "not configured" }.
 * TODO_REAL_DATA: implement the chosen provider adapter here.
 */
import { SITE_MODE, flags } from "@/site.config";

export type Provider = "stripe" | "shopify" | "razorpay";

export type CheckoutResult =
  | { ok: false; reason: "not configured" | "disabled in this mode"; provider: Provider | null }
  | { ok: true; url: string; provider: Provider };

function configuredProvider(): Provider | null {
  if (process.env.STRIPE_SECRET_KEY) return "stripe";
  if (process.env.SHOPIFY_STOREFRONT_TOKEN && process.env.SHOPIFY_STORE_DOMAIN) return "shopify";
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) return "razorpay";
  return null;
}

export function checkoutState(): { enabled: boolean; label: string } {
  return { enabled: false, label: "Checkout opens at launch" };
}

export async function createCheckout(_items: { slug: string; qty: number }[]): Promise<CheckoutResult> {
  void _items;
  const provider = configuredProvider();
  if (SITE_MODE !== "live" || !flags.checkoutEnabled) {
    return { ok: false, reason: "disabled in this mode", provider };
  }
  // Even in live mode no adapter is implemented in this build.
  return { ok: false, reason: "not configured", provider };
}

export async function createSubscription(_plan: {
  productSlug: string;
  rhythmWeeks: number;
}): Promise<CheckoutResult> {
  void _plan;
  const provider = configuredProvider();
  if (SITE_MODE !== "live" || !flags.checkoutEnabled || !process.env.SUBSCRIPTION_ENABLED) {
    return { ok: false, reason: "disabled in this mode", provider };
  }
  return { ok: false, reason: "not configured", provider };
}
