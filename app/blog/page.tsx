import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Seva, Bhakti aur Samachar",
  description: "Shri Bankey Bihari Trust ke blogs: seva, utsav, daan aur bhakti ki kahaniyan.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <main className="page-hero">
      <span className="eyebrow">Blog</span>
      <h1 className="section-title gold-text">Seva Ki Kahaniyan</h1>
      <div className="blog-grid" style={{ marginTop: 50 }}>
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
            <div className="cover" style={{ background: p.coverGradient }} />
            <div className="body">
              <div className="meta">
                {p.geo.city} · {new Date(p.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </div>
              <h2>{p.title}</h2>
              <p style={{ color: "rgba(255,244,227,.75)", fontSize: ".92rem" }}>{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
