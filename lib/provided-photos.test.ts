import { describe,expect,it } from "vitest";
import { storageUrl } from "@/lib/content";
import { providedGallery } from "@/lib/provided-photos";

describe("owner photograph URLs",()=>{
 it("serves bundled photos independently of Supabase configuration",()=>{
  expect(storageUrl("/images/coffee-and-books.webp","")).toBe("/images/coffee-and-books.webp");
  expect(storageUrl("menu/example.webp","https://project.supabase.co")).toBe("https://project.supabase.co/storage/v1/object/public/menu-images/menu/example.webp");
  expect(storageUrl(null,"")).toBeNull();
 });
 it("publishes six distinct photographs with descriptive alt text",()=>{
  expect(providedGallery).toHaveLength(6);
  expect(new Set(providedGallery.map((photo)=>photo.image_path)).size).toBe(6);
  expect(providedGallery.every((photo)=>photo.alt.ru.length>10&&photo.is_published)).toBe(true);
 });
});
