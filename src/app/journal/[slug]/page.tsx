import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts, postBySlug } from "@/data/journal";
import { articleLd, pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { SmartImage } from "@/components/SmartImage";
import { imageExists } from "@/lib/images";
import { welfareLine } from "@/site.config";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.excerpt, path: `/journal/${p.slug}`, type: "article" });
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug);
  return (
    <>
      <JsonLd data={articleLd(post, imageExists(post.cover))} />
      <PageHeader
        eyebrow={post.tag}
        title={post.title}
        intro={post.excerpt}
        trail={[
          { name: "Journal", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ]}
      />
      <article className="wrap-narrow py-12">
        <SmartImage src={post.cover} alt={post.coverAlt} ratio="aspect-[16/9]" className="mb-10 rounded-3xl" sizes="(min-width: 768px) 48rem, 100vw" priority />
        <div className="prose-maitri">
          {post.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
        </div>
        <aside className="card mt-10 border-moss p-6">
          <p className="font-medium">{welfareLine()}</p>
          <Link href="/mission" className="link-u mt-2 inline-block font-bold text-teal">Read about our mission</Link>
        </aside>
        {more.length > 0 && (
          <p className="mt-8">
            Next:{" "}
            {more.map((m) => (
              <Link key={m.slug} href={`/journal/${m.slug}`} className="link-u font-bold text-teal">{m.title}</Link>
            ))}
          </p>
        )}
        <p className="mt-4"><Link href="/journal" className="link-u font-bold text-teal">All journal posts</Link></p>
      </article>
    </>
  );
}
