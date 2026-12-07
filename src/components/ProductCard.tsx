import Link from "next/link";
import { formatPrice, categoryLabel, type Product } from "@/data/products";
import { flags } from "@/site.config";
import { SmartImage } from "./SmartImage";

export function ProductCard({
  p,
  sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 80vw",
}: {
  p: Product;
  sizes?: string;
}) {
  return (
    <article className="group relative">
      <SmartImage
        src={p.image}
        alt={`${p.name}, pack shot`}
        ratio="aspect-[4/5]"
        className="rounded-2xl"
        sizes={sizes}
        imgClassName="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
      >
        {flags.showSampleLabels && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
            Sample
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-white px-4 py-2.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-teal opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        >
          View product
        </span>
      </SmartImage>
      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-moss-deep">{categoryLabel(p.category)}</p>
        <h3 className="mt-1 text-xl text-teal">
          <Link href={`/shop/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{p.blurb}</p>
        <p className="mt-2 font-bold">
          {formatPrice(p.price)} <span className="text-sm font-normal text-ink-soft">/ {p.unit}</span>
        </p>
      </div>
    </article>
  );
}
