import Link from "next/link";
import { formatPrice, categoryLabel, type Product } from "@/data/products";
import { ProductArt } from "./art";
import { SampleBadge } from "./PreviewRibbon";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card relative flex h-full flex-col overflow-hidden">
      <div className="relative">
        <ProductArt kind={p.art} className="block aspect-[4/3] w-full" />
        <SampleBadge className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-sm font-medium text-moss-deep">{categoryLabel(p.category)}</p>
        <h3 className="text-xl font-semibold text-teal">
          <Link href={`/shop/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline">
            {p.name}
          </Link>
        </h3>
        <p className="flex-1">{p.blurb}</p>
        <p className="font-bold">
          {formatPrice(p.price)} <span className="font-normal">/ {p.unit}</span>
        </p>
      </div>
    </article>
  );
}
