import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { productBySlug, products, categoryLabel, formatPrice } from "@/data/products";
import { pageMeta, productLd } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot, ProductArt } from "@/components/art";
import { SampleBadge } from "@/components/PreviewRibbon";
import { JsonLd } from "@/components/JsonLd";
import { welfareLine, WELFARE_PERCENT } from "@/site.config";
import { checkoutState } from "@/lib/checkout";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return pageMeta({
    title: p.name,
    description: `${p.blurb} ${welfareLine()}`,
    path: `/shop/${p.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const co = checkoutState();
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={productLd(p)} />
      <PageHeader
        title={p.name}
        intro={p.blurb}
        trail={[
          { name: "Shop", path: "/shop" },
          { name: p.name, path: `/shop/${p.slug}` },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2">
        <div className="space-y-4">
          <div className="card relative overflow-hidden">
            <ProductArt kind={p.art} className="block aspect-[4/3] w-full" />
            <SampleBadge className="absolute left-3 top-3" />
          </div>
          <ImageSlot label={`${p.name}: pack photo (TODO_REAL_DATA)`} />
        </div>
        <div>
          <p className="text-sm font-medium text-moss-deep">{categoryLabel(p.category)}</p>
          <p className="mt-2 font-display text-4xl font-semibold text-teal">
            {formatPrice(p.price)} <span className="text-lg font-normal text-charcoal">/ {p.unit}</span>
          </p>
          <p className="mt-1 text-sm">
            Sample price in GBP. Final prices are confirmed at launch.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" aria-disabled="true" aria-describedby="co-note" className="btn">
              {co.label}
            </button>
            <Link href="/early-access" className="btn btn-berry">Reserve a plan</Link>
          </div>
          <p id="co-note" className="mt-3 text-sm">
            Checkout is not open yet. Nothing can be ordered or charged from this page.
          </p>

          <div className="card mt-8 border-moss p-5">
            <h2 className="text-xl font-semibold text-teal">A bit of good, on every order</h2>
            <p className="mt-1">
              {welfareLine()}
              {WELFARE_PERCENT === null && " The exact figure shows here once confirmed."}
            </p>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-teal">About this product</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-teal">Ingredients and analysis</h2>
          <p className="mt-2">{p.ingredients}</p>
          <p className="mt-6 text-sm">General information only, not veterinary advice. If your dog has health needs, ask your vet.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-6" aria-labelledby="rel-h">
          <h2 id="rel-h" className="text-2xl font-semibold text-teal">More in {categoryLabel(p.category)}</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/shop/${r.slug}`} className="btn btn-ghost">{r.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
