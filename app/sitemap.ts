export const dynamic="force-static";
import type { MetadataRoute } from "next";
import { locales } from "@/lib/content";

function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return configured && /^https?:\/\//i.test(configured) ? configured.replace(/\/$/, "") : "http://localhost:3000";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/menu", "/founder", "/training", "/contact"];
  return locales.flatMap((locale) => pages.map((page) => ({
    url: `${siteUrl()}/${locale}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "/menu" ? "weekly" as const : "monthly" as const,
    priority: page === "" ? 1 : 0.8,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, `${siteUrl()}/${language}${page}`])) },
  })));
}
