import fs from "node:fs";
import path from "node:path";

/**
 * True when /public/<src> exists. Evaluated on the server at render/build time,
 * so a rebuild picks up newly dropped-in photographs. Until then the on-brand
 * gradient fallback is shown.
 */
export function imageExists(src: string): boolean {
  if (!src.startsWith("/images/")) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

/** slug -> whether /images/product-<slug>.jpg exists. Passed to client components. */
export function productImageMap(items: { slug: string; image: string }[]): Record<string, boolean> {
  return Object.fromEntries(items.map((p) => [p.slug, imageExists(p.image)]));
}
