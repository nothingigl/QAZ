export const dynamic="force-static";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = configured && /^https?:\/\//i.test(configured) ? configured.replace(/\/$/, "") : "http://localhost:3000";
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/auth"] }, sitemap: `${base}/sitemap.xml` };
}
