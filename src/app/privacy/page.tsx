import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { GA_ID, brand } from "@/site.config";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How Good Dog handles your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  // TODO_REAL_DATA: replace this draft with lawyer-reviewed privacy policy (UK GDPR / India DPDP as applicable)
  return (
    <>
      <PageHeader title="Privacy" intro="Draft summary. A full policy is added before launch." trail={[{ name: "Privacy", path: "/privacy" }]} />
      <div className="prose-maitri mx-auto max-w-3xl px-5 py-12">
        <p>We collect only what you give us: your email address, any message you write, and (if you use the plan builder) your dog&apos;s size, age and activity level so we can suggest a plan.</p>
        <h2>How we use it</h2>
        <p>To tell you when plans open, to reply to your message, and to improve the plan builder. We do not sell your data.</p>
        <h2>Analytics</h2>
        <p>{GA_ID ? "This site uses Google Analytics with IP anonymisation." : "This site currently runs no analytics or tracking scripts."}</p>
        <h2>Your rights</h2>
        <p>You can ask us to see, correct or delete your data at any time. Contact: {brand.contactEmail} (placeholder).</p>
        <p>This page is a draft placeholder and is not legal advice.</p>
      </div>
    </>
  );
}
