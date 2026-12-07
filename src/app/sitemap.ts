import type { MetadataRoute } from "next";
import { SITE_URL } from "@/site.config";
import { products } from "@/data/products";
import { posts } from "@/data/journal";

const staticPaths = ["/", "/shop", "/food", "/mission", "/about", "/journal", "/faq", "/early-access", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => (p === "/" ? SITE_URL : `${SITE_URL}${p}`);
  return [
    ...staticPaths.map((p) => ({ url: u(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: u(`/shop/${p.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: u(`/journal/${p.slug}`), lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
