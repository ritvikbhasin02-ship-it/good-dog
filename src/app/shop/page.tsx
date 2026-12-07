import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { categories, productsInCategory } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { SubscribeForm } from "@/components/SubscribeForm";
import { flags, welfareLine } from "@/site.config";

export const metadata = pageMeta({
  title: "Shop dog food, treats, care and gear",
  description: "Shop dog food, treats, grooming care and walk gear for good dogs. A share of every order funds dog rescue and welfare.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The range"
        title="Shop dog food, treats, care and gear"
        intro={
          <>
            Browse our <strong className="font-bold text-ink">dog food</strong>, treats, grooming care and walk gear. {welfareLine()}
          </>
        }
        trail={[{ name: "Shop", path: "/shop" }]}
      />

      <nav aria-label="Categories" className="sticky top-[61px] z-30 border-b border-greige bg-paper/95 backdrop-blur">
        <ul className="wrap flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="btn btn-ghost !min-h-10 !px-5 !py-1 whitespace-nowrap">{c.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap py-12">
        {flags.showSampleLabels && (
          <p className="card mb-10 p-4 text-sm">
            This is a preview. Products, packs and prices are samples, and checkout is not open.
          </p>
        )}
        {categories.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="mb-16 scroll-mt-32">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 id={`${c.id}-h`} className="text-4xl text-teal">{c.label}</h2>
              <p className="text-ink-soft">{c.blurb}</p>
            </div>
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {productsInCategory(c.id).map((p) => (
                <li key={p.slug}><ProductCard p={p} /></li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="shop-plan-h" className="on-dark rounded-3xl bg-teal px-6 py-12 text-white md:px-14">
          <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="shop-plan-h" className="text-3xl md:text-4xl">Not sure which food? Build a plan.</h2>
              <p className="mt-3 max-w-lg text-white/90">Answer three quick questions and we will suggest a food, pack size and delivery rhythm.</p>
              <Link href="/food" className="btn btn-light mt-6">Start the plan builder</Link>
            </div>
            <div>
              <p className="eyebrow text-greige">Hear first when ordering opens</p>
              <div className="mt-3"><SubscribeForm source="shop" dark button="Notify me" /></div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
