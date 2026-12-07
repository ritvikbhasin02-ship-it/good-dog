import { pageMeta, faqLd } from "@/lib/seo";
import { faqs } from "@/data/faq";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMeta({
  title: "FAQ",
  description: "Answers about our food, plans, shipping and welfare giving.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHeader title="FAQ" intro="Short, honest answers." trail={[{ name: "FAQ", path: "/faq" }]} />
      <div className="mx-auto max-w-3xl px-5 py-12">
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-display text-xl font-semibold text-teal marker:hidden">
                <span className="flex items-start justify-between gap-4">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
