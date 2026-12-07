import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts, postBySlug } from "@/data/journal";
import { articleLd, pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ImageSlot } from "@/components/art";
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
  return (
    <>
      <JsonLd data={articleLd(post)} />
      <PageHeader
        title={post.title}
        intro={post.excerpt}
        trail={[
          { name: "Journal", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <ImageSlot label="Article header illustration or photo (TODO_REAL_DATA)" ratio="16 / 7" className="mb-8" />
        <div className="prose-maitri text-lg">
          {post.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2 className="font-semibold text-teal">{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
        </div>
        <aside className="card mt-10 p-5">
          <p>{welfareLine()}</p>
          <Link href="/mission" className="mt-2 inline-block font-bold text-teal underline underline-offset-4">Read about our mission</Link>
        </aside>
        <p className="mt-6"><Link href="/journal" className="font-bold text-teal underline underline-offset-4">All journal posts</Link></p>
      </article>
    </>
  );
}
