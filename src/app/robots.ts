import type { MetadataRoute } from "next";
import { SITE_URL, flags } from "@/site.config";

export default function robots(): MetadataRoute.Robots {
  if (flags.noindex) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
