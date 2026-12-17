import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { PAGES } from "@/lib/pages";
import { TRUST } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).map((p) => ({
    url: `${TRUST.url}/blog/${p.slug}`,
    lastModified: p.publishedAt,
  }));
  return [
    { url: TRUST.url, lastModified: new Date() },
    { url: `${TRUST.url}/blog`, lastModified: new Date() },
    ...Object.keys(PAGES).map((k) => ({ url: TRUST.url + k })),
    ...["/privacy", "/terms"].map((k) => ({ url: TRUST.url + k })),
    ...posts,
  ];
}
