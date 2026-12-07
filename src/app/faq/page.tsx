import Link from "next/link";
import { pageMeta, faqLd } from "@/lib/seo";
import { faqs } from "@/data/faq";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMeta({
  title: "Dog food FAQ: plans, shipping and welfare giving",
  description: "Answers about Good Dog's dog food, plans, shipping and welfare giving.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHeader
        eyebrow="FAQ"
        title="Dog food questions, answered honestly"
        intro={<>Short answers about our <strong className="font-bold">dog food</strong>, plans, shipping and welfare giving.</>}
        trail={[{ name: "FAQ", path: "/faq" }]}
      />
      <div className="wrap-narrow py-12">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="card group p-5">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-display text-xl font-semibold text-teal">
                {f.q}
                <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10">
          Still wondering? <Link href="/contact" className="link-u font-bold text-teal">Send us a note</Link>.
        </p>
      </div>
    </>
  );
}
