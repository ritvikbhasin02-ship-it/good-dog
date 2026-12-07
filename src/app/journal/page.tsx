import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { posts } from "@/data/journal";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: "Journal",
  description: "Plain-language notes on feeding, labels and everyday dog care.",
  path: "/journal",
});

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function JournalPage() {
  return (
    <>
      <PageHeader title="Journal" intro="Plain-language notes on feeding, labels and everyday dog care." trail={[{ name: "Journal", path: "/journal" }]} />
      <div className="mx-auto max-w-4xl px-5 py-12">
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.slug} className="card relative p-6">
              <p className="text-sm">
                <time dateTime={p.date}>{fmt(p.date)}</time> · {p.readMins} min read
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-teal">
                <Link href={`/journal/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
