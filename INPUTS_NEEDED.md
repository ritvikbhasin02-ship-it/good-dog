# Inputs needed before launch

Every placeholder in code is marked `// TODO_REAL_DATA:`. Search with `grep -rn TODO_REAL_DATA src`.

## Brand and legal
- `src/site.config.ts`: `WELFARE_PERCENT` (real share; currently `null`, UI says "A share"), legal entity name/address/company number, contact email, social profile URLs (Organization `sameAs`).
- Real logo (current mark is an inline SVG placeholder) and favicon (`src/app/icon.svg`).
- `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`: lawyer-reviewed policies (UK GDPR / India DPDP as applicable); terms of sale before checkout opens.
- `src/app/contact/page.tsx`: real email, postal address, social links.

## Products (`src/data/products.ts`)
- All 10 products are SAMPLES: real names, prices, pack sizes, stock.
- Ingredient panels and analytical constituents for each food and treat; shampoo bar INCI list; lead/collar materials and size chart.
- Real, rights-cleared product photography with alt text (replace `ImageSlot` placeholders and `ProductArt` SVGs).
- Real availability for Product JSON-LD (`src/lib/seo.ts`).

## Mission and impact
- `src/data/impact.ts`: confirmed welfare partners (name, focus, link, logo), confirmed totals (set aside, orders, dogs helped), and a "last updated" date. Do not publish numbers that are not confirmed.
- Mission page photo (`src/app/mission/page.tsx`); article header images (`src/app/journal/[slug]/page.tsx`).
- `NEXT_PUBLIC_TRUST_URL`: the welfare family site.

## Nutrition and plans
- `src/data/plan.ts`: replace the placeholder plan logic with a real feeding calculator, pack sizes and delivery rhythm rules, signed off by a vet or canine nutritionist.
- `src/data/journal.ts`: vet/nutritionist review of both posts.

## Infrastructure
- `SUBSCRIBE_ENDPOINT`: webhook or form service (email list, CRM, Sheet). Receives JSON `{ email, source, message?, plan?, mode, at }`.
- Payments: choose Stripe, Shopify or Razorpay and implement the adapter in `src/lib/checkout.ts`; subscription billing likewise (stub is guarded by env + `live` mode + `flags.checkoutEnabled` in `src/site.config.ts`).
- `NEXT_PUBLIC_SITE_URL` (production domain), optional `NEXT_PUBLIC_GA_ID` (a cookie/consent notice may be needed if set).
- Shipping rules (India first, international later) before checkout opens.
