import type { Metadata } from "next";
import { SITE_URL, SITE_MODE, brand, flags, WELFARE_PERCENT } from "@/site.config";
import { formatPrice, type Product } from "@/data/products";
import type { JournalPost } from "@/data/journal";
import type { Faq } from "@/data/faq";

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export function ogUrl(title: string, sub?: string) {
  const q = new URLSearchParams({ title });
  if (sub) q.set("sub", sub);
  return `/og?${q.toString()}`;
}

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: abs(opts.path) },
    robots: flags.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: abs(opts.path),
      siteName: brand.name,
      type: opts.type ?? "website",
      locale: "en_GB",
      images: [{ url: ogUrl(opts.title), width: 1200, height: 630, alt: `${brand.name}: ${opts.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [ogUrl(opts.title)],
    },
  };
}

export const orgLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  legalName: brand.legalName,
  url: SITE_URL,
  slogan: brand.tagline,
  description: brand.description,
  logo: abs("/icon.svg"),
  email: brand.contactEmail,
  ...(brand.sameAs.length ? { sameAs: brand.sameAs } : {}),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: brand.name,
  url: SITE_URL,
  description: brand.description,
  inLanguage: "en-GB",
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const productLd = (p: Product, imageExists = false) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: SITE_MODE === "preview" ? `${p.name} (sample)` : p.name,
  description: p.description,
  category: p.category,
  sku: p.slug,
  ...(imageExists ? { image: [abs(p.image)] } : {}),
  brand: { "@type": "Brand", name: brand.name },
  url: abs(`/shop/${p.slug}`),
  // Offers are only published in live mode: sample prices must never be machine-readable offers.
  ...(SITE_MODE === "live"
    ? {
        offers: {
          "@type": "Offer",
          priceCurrency: brand.currency,
          price: p.price,
          availability: "https://schema.org/PreOrder", // TODO_REAL_DATA: real availability
          url: abs(`/shop/${p.slug}`),
        },
      }
    : {}),
  additionalProperty: [
    { "@type": "PropertyValue", name: "Pack", value: p.unit },
    { "@type": "PropertyValue", name: "Display price", value: formatPrice(p.price) },
    ...(WELFARE_PERCENT !== null
      ? [{ "@type": "PropertyValue", name: "Welfare share", value: `${WELFARE_PERCENT}%` }]
      : []),
  ],
});

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const articleLd = (post: JournalPost, imageExists = false) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.excerpt,
  datePublished: post.date,
  dateModified: post.date,
  mainEntityOfPage: abs(`/journal/${post.slug}`),
  author: { "@type": "Organization", name: brand.name },
  publisher: { "@type": "Organization", name: brand.name },
  image: imageExists ? abs(post.cover) : abs(ogUrl(post.title)),
});
