import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "../lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description:
    "Articles from Falestix on building websites, apps and AI solutions for growing businesses.",
};

export default function BlogPage() {
  return (
    <main className="container" style={{ padding: "120px 24px 80px", maxWidth: "860px" }}>
      <p style={{ marginBottom: "12px" }}>
        <Link href="/">← Falestix home</Link>
      </p>
      <h1 style={{ fontSize: "clamp(36px, 6vw, 56px)", lineHeight: 1.1, marginBottom: "16px" }}>
        Blog
      </h1>
      <p style={{ fontSize: "18px", lineHeight: 1.7, marginBottom: "48px" }}>
        Notes on websites, apps and AI solutions for growing businesses.
      </p>
      <div style={{ display: "grid", gap: "24px" }}>
        {posts.map((post) => (
          <article
            key={post.slug}
            style={{
              border: "1px solid rgba(20, 17, 26, 0.12)",
              borderRadius: "16px",
              padding: "28px",
            }}
          >
            <p style={{ fontSize: "14px", opacity: 0.7, marginBottom: "8px" }}>
              {new Date(post.date + "T00:00:00").toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h2 style={{ fontSize: "26px", lineHeight: 1.3, marginBottom: "12px" }}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p style={{ lineHeight: 1.7, marginBottom: "16px" }}>{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`}>Read article →</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
