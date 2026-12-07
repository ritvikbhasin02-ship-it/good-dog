import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { brand } from "@/site.config";

export const metadata = pageMeta({
  title: "Terms",
  description: "Terms of use for the Good Dog website.",
  path: "/terms",
});

export default function TermsPage() {
  // TODO_REAL_DATA: replace with lawyer-reviewed terms of sale and website terms
  return (
    <>
      <PageHeader title="Terms" intro="Draft summary. Full terms are added before launch." trail={[{ name: "Terms", path: "/terms" }]} />
      <div className="prose-maitri mx-auto max-w-3xl px-5 py-12">
        <p>{brand.name} is not yet taking orders. Products, packs and prices shown are samples and may change.</p>
        <h2>General information</h2>
        <p>Content on this site is general information about dog food and care. It is not veterinary advice. Please ask your vet about your dog&apos;s individual needs.</p>
        <h2>Reserving a plan</h2>
        <p>Registering interest is not an order, creates no obligation and takes no payment.</p>
        <h2>Welfare giving</h2>
        <p>A share of every order is set aside for dog rescue and welfare work. The exact share and partners are published on the mission page once confirmed.</p>
        <p>This page is a draft placeholder and is not legal advice.</p>
      </div>
    </>
  );
}
