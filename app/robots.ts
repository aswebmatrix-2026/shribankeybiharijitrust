import type { MetadataRoute } from "next";
import { TRUST } from "@/lib/config";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${TRUST.url}/sitemap.xml` };
}
