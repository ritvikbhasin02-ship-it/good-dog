import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { posts } from "@/data/journal";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";

export const metadata = pageMeta({
  title: "Dog care journal: feeding, labels and everyday care",
  description: "Plain-language dog care guides on feeding, reading labels and everyday care.",
  path: "/journal",
});

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Dog care guides in plain language"
        intro={<>Calm, general <strong className="font-bold">dog care guides</strong> on feeding, labels and everyday life with your dog.</>}
        trail={[{ name: "Journal", path: "/journal" }]}
      />
      <div className="wrap py-14">
        <ul className="grid gap-10 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <SmartImage
                  src={p.cover}
                  alt={p.coverAlt}
                  ratio="aspect-[16/10]"
                  className="rounded-3xl"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <p className="mt-5 text-sm text-ink-soft">
                  <span className="font-bold uppercase tracking-[0.12em] text-moss-deep">{p.tag}</span> &middot;{" "}
                  <time dateTime={p.date}>{fmt(p.date)}</time> &middot; {p.readMins} min read
                </p>
                <h2 className="mt-2 text-3xl text-teal group-hover:underline">{p.title}</h2>
                <p className="mt-2 text-ink-soft">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
