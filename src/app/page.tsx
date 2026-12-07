import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { brand, welfareLine } from "@/site.config";
import { categories, products } from "@/data/products";
import { impactStats } from "@/data/impact";
import { HeroArt, Divider, ProductArt } from "@/components/art";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ProductCard } from "@/components/ProductCard";

export const metadata = pageMeta({
  title: `${brand.name}: ${brand.tagline}`,
  description: brand.description,
  path: "/",
});

const pillars = [
  { t: "Clear ingredients", d: "Plain labels and named ingredients, with full panels published at launch." },
  { t: "No mystery meat", d: "If we can't name it, it doesn't go in the bowl." },
  { t: "A mission on every pack", d: "A share of every order is set aside for dog rescue and welfare." },
];

export default function Home() {
  const featured = products.filter((p) => p.category === "food").slice(0, 3);
  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="font-medium text-berry">{brand.tagline}</p>
            <h1 className="mt-3 text-5xl font-semibold text-teal md:text-6xl">
              Good food. Good dogs. A bit of good done.
            </h1>
            <p className="mt-5 max-w-xl text-xl">
              Honest nutrition and everyday care — and a share of every order goes to dog rescue.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/food" className="btn btn-primary">Build your dog&apos;s plan</Link>
              <Link href="/shop" className="btn btn-ghost">Shop</Link>
            </div>
          </div>
          <HeroArt className="mx-auto w-full max-w-md" />
        </div>
      </section>
      <Divider />

      <section className="bg-teal text-sand on-dark" aria-labelledby="stand-h">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="stand-h" className="text-3xl font-semibold md:text-4xl">What we stand for</h2>
          <p className="mt-3 max-w-2xl text-xl">
            Clear ingredients, no mystery meat, and a mission on every pack.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.t} className="rounded-2xl border border-sand/40 p-6">
                <h3 className="text-xl font-semibold">{p.t}</h3>
                <p className="mt-2">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="cats-h">
        <h2 id="cats-h" className="text-3xl font-semibold text-teal md:text-4xl">Shop by category</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const first = products.find((p) => p.category === c.id)!;
            return (
              <li key={c.id} className="card relative overflow-hidden">
                <ProductArt kind={first.art} className="block aspect-[4/3] w-full" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-teal">
                    <Link href={`/shop#${c.id}`} className="after:absolute after:inset-0 after:content-[''] hover:underline">
                      {c.label}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm">{c.blurb}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <h3 className="mt-14 text-2xl font-semibold text-teal">Our food, at a glance</h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}><ProductCard p={p} /></li>
          ))}
        </ul>
      </section>

      <section className="bg-paper" aria-labelledby="plan-h">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-[1fr_auto]">
          <div>
            <h2 id="plan-h" className="text-3xl font-semibold text-teal md:text-4xl">Tell us about your dog and we&apos;ll suggest a plan.</h2>
            <p className="mt-3 max-w-2xl text-lg">
              Pick a size, age and activity level. We suggest a food, a pack size and a delivery rhythm: every 2, 4 or 6 weeks.
            </p>
          </div>
          <Link href="/food" className="btn btn-primary">Start the plan builder</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="impact-h">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 id="impact-h" className="text-3xl font-semibold text-teal md:text-4xl">A bit of good, on every order</h2>
            <p className="mt-3 text-lg">{welfareLine()} We&apos;ll show exactly where it goes as partners and numbers are confirmed.</p>
            <Link href="/mission" className="btn btn-ghost mt-6">Our impact</Link>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {impactStats.map((s) => (
              <div key={s.id} className="card flex flex-col-reverse p-4 text-center">
                <dd className="font-display text-2xl font-semibold text-berry">
                  {s.value === null ? "Soon" : s.value}
                </dd>
                <dt className="mt-1 text-xs font-medium">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark bg-charcoal text-sand" aria-labelledby="join-h">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 id="join-h" className="text-3xl font-semibold md:text-4xl">Join the pack.</h2>
          <p className="mx-auto mt-3 max-w-xl">Be first to hear when plans open. No spam, and nothing is ordered or charged.</p>
          <div className="mx-auto mt-6 max-w-xl text-left">
            <SubscribeForm source="home" dark />
          </div>
        </div>
      </section>
    </>
  );
}
