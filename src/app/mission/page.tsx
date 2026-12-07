import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { impactStats, partners, impactUpdatedLabel } from "@/data/impact";
import { TRUST_URL, welfareLine, WELFARE_PERCENT } from "@/site.config";
import { ImageSlot } from "@/components/art";

export const metadata = pageMeta({
  title: "Our mission",
  description: "Good Dog means kindness. Every order sets aside a share for dog rescue and welfare work.",
  path: "/mission",
});

export default function MissionPage() {
  return (
    <>
      <PageHeader title="Our mission" intro="Good Dog means kindness." trail={[{ name: "Our mission", path: "/mission" }]} />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="prose-maitri text-lg">
            <p>
              Good Dog means kindness. Every order sets aside a share for dog rescue and welfare work, funnelled through our wider welfare family. We&apos;ll show exactly where it goes — partners and numbers land here as they&apos;re confirmed.
            </p>
            <p className="card border-moss p-5 font-medium">
              {welfareLine()}
              {WELFARE_PERCENT === null && " The exact figure appears here and on every product once confirmed."}
            </p>
            {TRUST_URL && (
              <p>
                <a href={TRUST_URL} rel="noopener" className="btn btn-primary no-underline">
                  Visit our welfare family
                </a>
              </p>
            )}
          </div>
          <ImageSlot label="Mission photo: rescue dog (rights-cleared; TODO_REAL_DATA)" ratio="4 / 5" />
        </div>

        <section aria-labelledby="impact-h" className="mt-16">
          <h2 id="impact-h" className="text-3xl font-semibold text-teal">Impact so far</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {impactStats.map((s) => (
              <div key={s.id} className="card flex flex-col-reverse p-6">
                <dd className="font-display text-4xl font-semibold text-berry">
                  {s.value === null ? "To be confirmed" : `${s.unit === "GBP" ? "£" : ""}${s.value.toLocaleString("en-GB")}`}
                </dd>
                <dt className="font-medium">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">{impactUpdatedLabel} We don&apos;t publish totals we can&apos;t stand behind.</p>
        </section>

        <section aria-labelledby="partners-h" className="mt-16">
          <h2 id="partners-h" className="text-3xl font-semibold text-teal">Welfare partners</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {partners.map((p) => (
              <li key={p.id} className="card p-6">
                <div className="placeholder-slot mb-4 h-20" role="img" aria-label="Partner logo placeholder">Logo placeholder</div>
                <h3 className="text-xl font-semibold text-teal">{p.name ?? "To be announced."}</h3>
                <p className="mt-1 text-sm">{p.focus ?? "We're finalising partners and will name them here before we take orders."}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
