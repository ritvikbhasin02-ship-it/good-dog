import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { productBySlug, products, categoryLabel, formatPrice, relatedProducts } from "@/data/products";
import { pageMeta, productLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";
import { Accordion } from "@/components/Accordion";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icons";
import { imageExists } from "@/lib/images";
import { welfareLine, WELFARE_PERCENT, flags } from "@/site.config";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name}, ${p.unit}`,
    description: `${p.blurb} ${welfareLine()}`,
    path: `/shop/${p.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const related = relatedProducts(p, 4);

  const primary = { src: p.image, alt: `${p.name}, pack shot`, exists: imageExists(p.image) };
  const extra = [2, 3].map((n) => {
    const src = p.image.replace(/\.jpg$/, `-${n}.jpg`);
    return { src, alt: `${p.name}, ${n === 2 ? "detail" : "in everyday use"}`, exists: imageExists(src) };
  });
  const gallery = primary.exists ? [primary, ...extra.filter((e) => e.exists)] : [primary, ...extra];

  const glance: [string, string][] = [
    ["Category", categoryLabel(p.category)],
    ["Format", p.format],
    ["For", p.lifeStage],
    ["Key point", p.highlight],
    ["Pack", p.unit],
    ["Ingredients", "Published at launch"],
  ];

  return (
    <>
      <JsonLd data={productLd(p, primary.exists)} />
      <div className="wrap pt-6">
        <Breadcrumbs
          trail={[
            { name: "Shop", path: "/shop" },
            { name: categoryLabel(p.category), path: `/shop#${p.category}` },
            { name: p.name, path: `/shop/${p.slug}` },
          ]}
        />
      </div>

      <div className="wrap grid gap-12 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-12">
        <ProductGallery images={gallery} sampleLabel={flags.showSampleLabels} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <Link href={`/shop#${p.category}`} className="eyebrow link-u text-berry">{categoryLabel(p.category)}</Link>
          <h1 className="mt-3 text-4xl text-teal md:text-5xl">{p.name}</h1>
          <p className="mt-5 font-display text-3xl font-semibold">
            {formatPrice(p.price)} <span className="text-lg font-normal text-ink-soft">/ {p.unit}</span>
          </p>
          <p className="mt-1 text-sm text-ink-soft">Sample price in GBP. Final prices are confirmed at launch.</p>
          <p className="mt-5 text-lg leading-relaxed">
            <strong className="font-bold text-teal">{p.name}</strong>: {p.description}
          </p>

          <div className="mt-7">
            <ProductBuy slug={p.slug} name={p.name} />
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-moss">
            <Icon name="heart" className="mt-0.5 h-6 w-6 shrink-0 text-berry" />
            <p className="text-sm">
              <span className="font-bold text-teal">A bit of good, on every order.</span> {welfareLine()}
              {WELFARE_PERCENT === null && " The exact figure shows here once confirmed."}
            </p>
          </div>

          <section aria-labelledby="glance-h" className="mt-9">
            <h2 id="glance-h" className="eyebrow text-berry">At a glance</h2>
            <table className="mt-3 w-full border-t border-greige text-left text-sm">
              <caption className="sr-only">Product details for {p.name}</caption>
              <tbody className="divide-y divide-greige">
                {glance.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="w-1/3 py-3 pr-4 align-top font-bold">{k}</th>
                    <td className="py-3 text-ink-soft">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="mt-9">
            <Accordion
              items={[
                {
                  title: "Details",
                  content: (
                    <ul className="list-disc space-y-1 pl-5">
                      {p.details.map((d) => (<li key={d}>{d}</li>))}
                    </ul>
                  ),
                },
                { title: "Ingredients and analysis", content: <p>{p.ingredients}</p> },
                {
                  title: "Delivery and plans",
                  content: (
                    <p>
                      We will ship India first, then international as we open. Rates and delivery times are confirmed before ordering opens.{" "}
                      <Link href="/food" className="link-u font-bold text-teal">Build a plan</Link> or{" "}
                      <Link href="/early-access" className="link-u font-bold text-teal">reserve one</Link>.
                    </p>
                  ),
                },
                {
                  title: "Good to know",
                  content: <p>General information only, not veterinary advice. If your dog has health needs or allergies, ask your vet before changing food.</p>,
                },
              ]}
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="related-h" className="border-t border-greige bg-white py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-h" className="text-3xl text-teal md:text-4xl">You may also like</h2>
            <Link href="/shop" className="link-u text-sm font-bold text-teal">Shop everything</Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}><ProductCard p={r} /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
