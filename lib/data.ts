import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { providedGallery } from "@/lib/provided-photos";
import { fallbackSettings } from "@/lib/content";
import { createPublicClient } from "@/lib/supabase/public";
import type { GalleryItem, MenuItem, Review, SiteSettings } from "@/types/database";

export interface PublicContent {
  settings: SiteSettings;
  items: MenuItem[];
  gallery: GalleryItem[];
  reviews: Review[];
  source: "supabase" | "fallback";
}

const fallback: PublicContent = { settings: fallbackSettings, items: [], gallery: providedGallery, reviews: [], source: "fallback" };

export const getPublicContent = cache(async (): Promise<PublicContent> => {
  noStore();
  const supabase = createPublicClient();
  if (!supabase) return fallback;
  const [settings, items, gallery, reviews] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabase.from("menu_items").select("*").eq("is_published", true).order("sort_order").order("created_at"),
    supabase.from("gallery_items").select("*").eq("is_published", true).order("sort_order").limit(6),
    supabase.from("reviews").select("*").eq("is_published", true).order("sort_order").limit(3),
  ]);
  const error = [settings, items, gallery, reviews].find((result) => result.error)?.error;
  if (error) {
    console.error("Supabase public read failed", error.message);
    return fallback;
  }
  return {
    settings: settings.data ? {...fallbackSettings,...settings.data} : fallbackSettings,
    items: items.data ?? [], gallery: gallery.data ?? [], reviews: reviews.data ?? [], source: "supabase",
  };
});
