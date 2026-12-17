import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { bg } from "@/lib/bg";

export const metadata: Metadata = {
  title: "Blog | Seva, Bhakti aur Samachar",
  description: "Shri Bankey Bihari Trust ke blogs: seva, utsav, daan aur bhakti ki kahaniyan.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main className="page-hero">
      <span className="eyebrow">Blog</span>
      <h1 className="section-title gold-text">Seva Ki Kahaniyan</h1>
      <div className="blog-grid" style={{ marginTop: 50 }}>
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
            <div className="cover" style={{ background: p.cover ? `center / cover url("${p.cover}")` : bg(`/images/blog-${p.slug}.jpg`, p.coverGradient) }} />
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
