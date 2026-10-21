import type { Metadata } from "next";
import { getPublicContent } from "@/lib/data";
import { isLocale, locales, localized, storageUrl, pageCopy, ui } from "@/lib/content";

export async function pageMetadata(locale: string, page = ""): Promise<Metadata> {
  if (!isLocale(locale)) return {};
  const { settings } = await getPublicContent();
  const names = { "": localized(settings.seo_title, locale), menu: ui[locale].menu, founder: pageCopy[locale].founder, story: pageCopy[locale].founder, training: localized(settings.training_title, locale), contact: ui[locale].contact };
  const overrides=settings.page_seo[(page==="story"?"founder":page||"home") as keyof typeof settings.page_seo];
  const title = localized(overrides.title,locale) || names[page as keyof typeof names] || localized(settings.seo_title, locale);
  const description = localized(overrides.description,locale) || (page === "training" ? localized(settings.training_body, locale).slice(0, 240) : localized(settings.seo_description, locale));
  const path = `/${locale}${page ? `/${page}` : ""}`;
  return { title, description, alternates: { canonical: path, languages: Object.fromEntries(locales.map((language) => [language, `/${language}${page ? `/${page}` : ""}`])) }, openGraph: { title, description, url: path, locale, images: [storageUrl(settings.og_image_path)??"/logo.jpg"] }, twitter: { card: "summary", title, description, images: [storageUrl(settings.og_image_path)??"/logo.jpg"] } };
}
