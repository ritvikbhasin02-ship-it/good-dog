import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { PlanBuilder } from "@/components/PlanBuilder";
import { ProductCard } from "@/components/ProductCard";
import { Icon, type IconName } from "@/components/Icons";
import { productsInCategory, products } from "@/data/products";
import { productImageMap } from "@/lib/images";

export const metadata = pageMeta({
  title: "Dog food plans: build a plan for your dog",
  description: "Tell us your dog's size, age and activity level and we'll suggest a dog food plan: a food, a pack size and a delivery rhythm.",
  path: "/food",
});

const points: { icon: IconName; t: string; d: string }[] = [
  { icon: "bowl", t: "Complete meals", d: "Our dry foods are formulated as complete daily meals. Full panels publish at launch." },
  { icon: "paw", t: "Right for the life stage", d: "Puppy, adult and senior recipes, because needs change as dogs do." },
  { icon: "leaf", t: "Simple options", d: "A single-protein, grain-free recipe for sensitive dogs. Always check with your vet." },
];

export default function FoodPage() {
  return (
    <>
      <PageHeader
        eyebrow="Food & plans"
        title="Dog food plans built around your dog"
        intro={
          <>
            Tell us about your dog and we&apos;ll suggest a <strong className="font-bold">dog food plan</strong>: a food, a pack size and a delivery rhythm of every 2, 4 or 6 weeks.
          </>
        }
        trail={[{ name: "Food & plans", path: "/food" }]}
        image="/images/category-food.jpg"
        imageAlt="A bowl of dog food on a kitchen floor"
      />
      <div className="wrap py-14">
        <section aria-labelledby="nut-h" className="mb-14">
          <h2 id="nut-h" className="text-3xl text-teal md:text-4xl">Nutrition, simply</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {points.map((x) => (
              <li key={x.t} className="card p-6">
                <Icon name={x.icon} className="h-8 w-8 text-moss-deep" />
                <h3 className="mt-4 text-xl text-teal">{x.t}</h3>
                <p className="mt-2 text-ink-soft">{x.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="plan-h" className="mb-16 scroll-mt-28" id="plan">
          <h2 id="plan-h" className="mb-6 text-3xl text-teal md:text-4xl">Plan builder</h2>
          <PlanBuilder imageMap={productImageMap(products)} />
        </section>

        <section aria-labelledby="foods-h">
          <h2 id="foods-h" className="text-3xl text-teal md:text-4xl">The food range</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {productsInCategory("food").map((p) => (
              <li key={p.slug}><ProductCard p={p} /></li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
