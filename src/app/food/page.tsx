import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { PlanBuilder } from "@/components/PlanBuilder";
import { ProductCard } from "@/components/ProductCard";
import { productsInCategory } from "@/data/products";

export const metadata = pageMeta({
  title: "Food & plans",
  description: "Tell us about your dog and we'll suggest a plan: a food, a pack size and a delivery rhythm.",
  path: "/food",
});

export default function FoodPage() {
  return (
    <>
      <PageHeader
        title="Food & plans"
        intro="Tell us about your dog and we'll suggest a plan."
        trail={[{ name: "Food & plans", path: "/food" }]}
      />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <section aria-labelledby="nut-h" className="mb-12 grid gap-6 md:grid-cols-3">
          <h2 id="nut-h" className="text-3xl font-semibold text-teal md:col-span-3">Nutrition, simply</h2>
          {[
            { t: "Complete meals", d: "Our dry foods are formulated as complete daily meals. Full panels publish at launch." },
            { t: "Right for the life stage", d: "Puppy, adult and senior recipes, because needs change as dogs do." },
            { t: "Gentle options", d: "Single-protein and grain-free choices for sensitive dogs. Always check with your vet." },
          ].map((x) => (
            <div key={x.t} className="card p-5">
              <h3 className="text-xl font-semibold text-teal">{x.t}</h3>
              <p className="mt-2">{x.d}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="plan-h" className="mb-14">
          <h2 id="plan-h" className="mb-6 text-3xl font-semibold text-teal">Plan builder</h2>
          <PlanBuilder />
        </section>

        <section aria-labelledby="foods-h">
          <h2 id="foods-h" className="text-3xl font-semibold text-teal">The food range</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productsInCategory("food").map((p) => (
              <li key={p.slug}><ProductCard p={p} /></li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
