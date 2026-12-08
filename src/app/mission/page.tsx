import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { Icon, type IconName } from "@/components/Icons";
import { impactStats, partners, impactUpdatedLabel } from "@/data/impact";
import { TRUST_URL, welfareLine, WELFARE_PERCENT } from "@/site.config";

export const metadata = pageMeta({
  title: "Our mission: dog rescue and welfare",
  description: "Good Dog means kindness. Every order sets aside a share for dog rescue and welfare work.",
  path: "/mission",
});

const how: { icon: IconName; t: string; d: string }[] = [
  { icon: "bag", t: "You order", d: "Every Good Dog order, food, treats, care or gear." },
  { icon: "tag", t: "A share is set aside", d: "A set share of each order is put aside for dog rescue and welfare." },
  { icon: "heart", t: "It reaches dogs in need", d: "Through welfare partners we will name here before we take orders." },
];

export default function MissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our mission"
        title="Dog rescue and welfare, built into every order"
        intro={
          <>
            Good Dog means kindness. Every order sets aside a share for <strong className="font-bold">dog rescue and welfare</strong> work.
          </>
        }
        trail={[{ name: "Our mission", path: "/mission" }]}
        image="/images/mission.jpg"
        imageAlt="A rescued dog resting on a blanket"
      />

      <div className="wrap py-14">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="prose-maitri">
            <p>
              We started Good Dog because good food and good deeds belong together. The money from your dog&apos;s dinner can help a dog who has no dinner at all.
            </p>
            <p className="card border-moss p-5 font-medium">
              {welfareLine()}
              {WELFARE_PERCENT === null && " The exact figure appears here and on every product once confirmed."}
            </p>
            {TRUST_URL && (
              <p>
                <a href={TRUST_URL} rel="noopener" className="btn btn-primary no-underline">Visit our welfare family</a>
              </p>
            )}
          </div>
          <SmartImage src="/images/mission.jpg" alt="A rescued dog resting on a blanket" ratio="aspect-[4/5]" className="rounded-3xl" sizes="(min-width: 768px) 35vw, 100vw" />
        </div>

        <section aria-labelledby="how-h" className="mt-20">
          <h2 id="how-h" className="text-3xl text-teal md:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {how.map((h, i) => (
              <li key={h.t} className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal font-display text-lg text-white">{i + 1}</span>
                  <Icon name={h.icon} className="h-7 w-7 text-moss-deep" />
                </div>
                <h3 className="mt-4 text-xl text-teal">{h.t}</h3>
                <p className="mt-2 text-ink-soft">{h.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="impact-h" className="mt-20">
          <h2 id="impact-h" className="text-3xl text-teal md:text-4xl">Impact so far</h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {impactStats.map((s) => (
              <div key={s.id} className="card flex flex-col-reverse p-6">
                <dd className="font-display text-4xl font-semibold text-berry">
                  {s.value === null ? "To be confirmed" : `${s.unit === "GBP" ? "£" : ""}${s.value.toLocaleString("en-GB")}`}
                </dd>
                <dt className="font-medium">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-ink-soft">{impactUpdatedLabel} We don&apos;t publish totals we can&apos;t stand behind.</p>
        </section>

        <section aria-labelledby="partners-h" className="mt-20">
          <h2 id="partners-h" className="text-3xl text-teal md:text-4xl">Welfare partners</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {partners.map((p) => (
              <li key={p.id} className="card p-6">
                <div className="mb-4 flex h-20 items-center justify-center rounded-xl bg-mist text-sm text-ink-soft" role="img" aria-label="Partner logo to come">
                  Logo to come
                </div>
                <h3 className="text-xl text-teal">{p.name ?? "To be announced"}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.focus ?? "We're finalising partners and will name them here before we take orders."}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="on-dark mt-20 rounded-3xl bg-teal px-6 py-12 text-white md:px-14" aria-labelledby="family-h">
          <h2 id="family-h" className="text-3xl md:text-4xl">Part of a family of brands that do good</h2>
          <p className="mt-3 max-w-2xl text-white/90">
            Good Dog is part of a small family of brands. We plan to direct this welfare share to Aangan, our sister trust (in formation), for its street-dog care — feeding, basic vet care and shelter.
            {!TRUST_URL && " The link to the trust appears here once its site is live."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {TRUST_URL && <a href={TRUST_URL} rel="noopener" className="btn btn-light">Meet the trust</a>}
            <Link href="/shop" className="btn btn-outline-light">Shop the range</Link>
          </div>
        </section>
      </div>
    </>
  );
}
