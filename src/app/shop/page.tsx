import { pageMeta } from "@/lib/seo";
import { categories, productsInCategory } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { flags } from "@/site.config";

export const metadata = pageMeta({
  title: "Shop",
  description: "Food, treats, care and gear for good dogs. A share of every order funds dog rescue and welfare.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHeader
        title="Shop"
        intro="Food, treats, care and gear for good dogs."
        trail={[{ name: "Shop", path: "/shop" }]}
      />
      <div className="mx-auto max-w-6xl px-5 py-12">
        {flags.showSampleLabels && (
          <p className="card mb-8 p-4 text-sm">
            This is a preview. Products, packs and prices are samples, and checkout is not open.
          </p>
        )}
        <nav aria-label="Categories" className="mb-10">
          <ul className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="btn btn-ghost">{c.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {categories.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="mb-14 scroll-mt-6">
            <h2 id={`${c.id}-h`} className="text-3xl font-semibold text-teal">{c.label}</h2>
            <p className="mt-1">{c.blurb}</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {productsInCategory(c.id).map((p) => (
                <li key={p.slug}><ProductCard p={p} /></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
