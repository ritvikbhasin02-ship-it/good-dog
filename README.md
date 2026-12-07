# Good Dog

Kind food for good dogs. Next.js 16.5 (App Router, Turbopack, Cache Components) + Tailwind CSS v4 + TypeScript.
International-facing dog nutrition and care brand with a visible welfare mission on every page.

**This is a pre-launch site.** Products, prices and packs are samples. Nothing can be ordered or charged.

## Run

```bash
npm install
cp .env.example .env.local   # optional; defaults to preview mode
npm run dev                  # local development
npm run build && npm start   # production check
npm run lint
```

Fonts (Fraunces, DM Sans) are self-hosted via `@fontsource`; there are no calls to Google Fonts.

## Where things live

| What | Where |
| --- | --- |
| Brand, palette, `WELFARE_PERCENT`, mode and flags | `src/site.config.ts` |
| Products, categories | `src/data/products.ts` |
| FAQ, journal, impact + partners, plan-builder rules | `src/data/faq.ts`, `journal.ts`, `impact.ts`, `plan.ts` |
| Checkout / subscription stub | `src/lib/checkout.ts` |
| SEO helpers + JSON-LD | `src/lib/seo.ts` |
| Sign-up endpoint | `src/app/api/subscribe/route.ts` |
| Palette tokens (Tailwind v4 `@theme`) | `src/app/globals.css` |

Palette: deep teal `#0E4753` (primary), cool off-white `#F5F6F5` and white, ink `#16191C`, moss `#5C7A4E`, berry `#8C2F39` (used sparingly), greige `#D9D6CE`. No yellow, cream, sand, gold, orange or amber. Tailwind's default colours are removed in `globals.css`.
Images: drop files into `public/images/` (see its README); until then gradient fallbacks show.

## Site modes (`NEXT_PUBLIC_SITE_MODE`)

| Mode | Search engines | Ribbon / Sample labels | Sign-ups | Checkout |
| --- | --- | --- | --- | --- |
| `preview` (default) | blocked (meta noindex + robots Disallow) | shown | off ("Sign-ups aren't open yet") | disabled |
| `prelaunch` | allowed | hidden | forwarded to `SUBSCRIBE_ENDPOINT` | disabled |
| `live` | allowed | hidden | forwarded | disabled until an adapter is implemented |

Product `offers` JSON-LD is only emitted in `live` mode so sample prices are never machine-readable offers.

## Truthful forms

All forms post to `/api/subscribe`, which forwards to `SUBSCRIBE_ENDPOINT` and reports success **only** when that endpoint answers 2xx. Otherwise the user sees "Sign-ups aren't open yet" (or a clear failure message). The site never claims an order.

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel: **Add New > Project**, import the repo. Framework preset: Next.js (auto-detected). Build command and output are the defaults.
3. Add environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_MODE`, and later `SUBSCRIBE_ENDPOINT`, `NEXT_PUBLIC_TRUST_URL`). `NEXT_PUBLIC_*` values are inlined at build time, so redeploy after changing them.
4. Deploy. Keep `NEXT_PUBLIC_SITE_MODE=preview` for review links; switch to `prelaunch` then `live` on the production domain.
5. Add the custom domain, set `NEXT_PUBLIC_SITE_URL` to it, and submit `/sitemap.xml` to Search Console.

See `INPUTS_NEEDED.md` for everything that must be replaced with real data before launch.
