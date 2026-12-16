import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getPosts } from "@/lib/blog";
import { TRUST } from "@/lib/config";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${TRUST.url}/blog/${post.slug}`;

  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    keywords: post.seo.metaKeywords,
    alternates: { canonical: post.seo.canonical || url },
    openGraph: {
      type: "article",
      title: post.og.title,
      description: post.og.description,
      url,
      images: [{ url: post.og.image, width: 1200, height: 630 }],
      publishedTime: post.publishedAt,
      authors: [post.author],
      locale: "hi_IN",
    },
    twitter: { card: "summary_large_image", title: post.og.title, description: post.og.description, images: [post.og.image] },
    other: {
      "geo.region": post.geo.regionCode,
      "geo.placename": post.geo.city,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seo.metaTitle,
    description: post.seo.metaDescription,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "NGO", name: TRUST.name },
    mainEntityOfPage: `${TRUST.url}/blog/${post.slug}`,
    contentLocation: { "@type": "Place", name: `${post.geo.city}, ${post.geo.region}` },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div className="meta">{post.geo.city}, {post.geo.region}</div>
      <h1>{post.title}</h1>

      <aside className="quick-answer" aria-label="Quick answer">
        <strong className="meta">Quick Answer</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>{post.aeoAnswer}</p>
      </aside>

      {post.body.split(/\n\s*\n/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      {post.faqs.length > 0 && (
        <section className="faq" style={{ marginTop: 60 }}>
          <h2 className="section-title" style={{ fontSize: "1.8rem" }}>FAQs</h2>
          {post.faqs.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </section>
      )}
    </article>
  );
}
