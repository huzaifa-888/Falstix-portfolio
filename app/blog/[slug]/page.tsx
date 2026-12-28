import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "../../lib/blog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    alternates: { canonical: `/blog/${post.slug}` },
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: `https://www.falestix.site/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="container" style={{ padding: "120px 24px 80px", maxWidth: "760px" }}>
      <p style={{ marginBottom: "24px" }}>
        <Link href="/blog">← All articles</Link>
      </p>
      <p style={{ fontSize: "14px", opacity: 0.7, marginBottom: "12px" }}>
        {new Date(post.date + "T00:00:00").toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      <h1 style={{ fontSize: "clamp(34px, 6vw, 52px)", lineHeight: 1.15, marginBottom: "32px" }}>
        {post.title}
      </h1>
      {post.content.map((block, index) =>
        block.startsWith("## ") ? (
          <h2
            key={index}
            style={{ fontSize: "28px", lineHeight: 1.3, margin: "40px 0 16px" }}
          >
            {block.slice(3)}
          </h2>
        ) : (
          <p key={index} style={{ fontSize: "18px", lineHeight: 1.8, marginBottom: "20px" }}>
            {block}
          </p>
        )
      )}
    </main>
  );
}
