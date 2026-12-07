import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { SubscribeForm } from "@/components/SubscribeForm";
import { brand } from "@/site.config";

export const metadata = pageMeta({
  title: "Contact",
  description: "Questions about Good Dog? Send us a note.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro="Questions, ideas or welfare partnership enquiries." trail={[{ name: "Contact", path: "/contact" }]} />
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-teal">Send a message</h2>
          <p className="mb-4 mt-1 text-sm">Messages are only delivered once the contact inbox is connected. You&apos;ll see a clear confirmation or a clear notice.</p>
          <SubscribeForm source="contact" button="Send message" withMessage />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-teal">Other ways</h2>
          {/* TODO_REAL_DATA: real contact email, postal address, social links */}
          <p className="mt-2">Email: {brand.contactEmail} (placeholder)</p>
          <p className="mt-2">{brand.legalName}</p>
        </div>
      </div>
    </>
  );
}
