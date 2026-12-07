import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { SubscribeForm } from "@/components/SubscribeForm";
import { flags } from "@/site.config";

export const metadata = pageMeta({
  title: "Reserve a plan",
  description: "Be first to hear when Good Dog plans open. Nothing is ordered or charged.",
  path: "/early-access",
});

export default function EarlyAccessPage() {
  return (
    <>
      <PageHeader
        title="Reserve a plan"
        intro="Subscriptions aren't open yet. Leave your email and we'll tell you first."
        trail={[{ name: "Reserve a plan", path: "/early-access" }]}
      />
      <div className="mx-auto max-w-xl px-5 py-12">
        <SubscribeForm source="early-access" button="Reserve a plan" />
        <p className="mt-4 text-sm">
          This registers your interest only. It is not an order and no payment is taken.
          {!flags.signupsAllowed && " In this preview, sign-ups are switched off."}
        </p>
      </div>
    </>
  );
}
