import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { Icon, type IconName } from "@/components/Icons";
import { brand, welfareLine } from "@/site.config";

export const metadata = pageMeta({
  title: "About Good Dog: kind dog food and care",
  description: "Good Dog means kindness. Honest dog food and everyday care, with a share of every order funding dog rescue and welfare.",
  path: "/about",
});

const principles: { icon: IconName; t: string; d: string }[] = [
  { icon: "leaf", t: "Clear ingredients", d: "Plain labels and named ingredients, with full panels published at launch." },
  { icon: "bowl", t: "No mystery meat", d: "If we can't name it, it doesn't go in the bowl." },
  { icon: "heart", t: "A mission on every pack", d: "A share of every order is set aside for dog rescue and welfare." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About Good Dog: kind food for good dogs"
        intro={
          <>
            {brand.meaning} We are building a <strong className="font-bold">dog food and care brand</strong> that is honest about what goes in the bowl and generous with what comes out of every order.
          </>
        }
        trail={[{ name: "About", path: "/about" }]}
      />
      <div className="wrap py-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <SmartImage src="/images/hero.jpg" alt="A dog and its owner walking together" ratio="aspect-[4/3]" className="rounded-3xl" sizes="(min-width: 768px) 45vw, 100vw" />
          <div className="prose-maitri">
            <p>Good Dog is a pre-launch brand. We are still finalising recipes, partners and prices, and we would rather tell you that than pretend otherwise.</p>
            <p>What we can promise already is how we want to work: clear labels, simple recipes for every life stage, and a visible mission. {welfareLine()}</p>
          </div>
        </div>

        <section aria-labelledby="princ-h" className="mt-20">
          <h2 id="princ-h" className="text-3xl text-teal md:text-4xl">What we stand for</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.t} className="card p-6">
                <Icon name={p.icon} className="h-8 w-8 text-moss-deep" />
                <h3 className="mt-4 text-xl text-teal">{p.t}</h3>
                <p className="mt-2 text-ink-soft">{p.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/mission" className="btn btn-primary">Our mission</Link>
          <Link href="/early-access" className="btn btn-ghost">Reserve a plan</Link>
        </div>
      </div>
    </>
  );
}
