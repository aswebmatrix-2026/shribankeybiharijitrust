import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { TRUST } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().map((p) => ({
    url: `${TRUST.url}/blog/${p.slug}`,
    lastModified: p.publishedAt,
  }));
  return [
    { url: TRUST.url, lastModified: new Date() },
    { url: `${TRUST.url}/blog`, lastModified: new Date() },
    ...posts,
  ];
}
