import { existsSync } from "node:fs";
import imageLoader from "@/lib/image-loader";
import { afterEach,describe,expect,it } from "vitest";
import { isLocale,localized,site,ui,whatsappUrl } from "@/lib/content";
import { locales } from "@/types/content";

describe("verified site content",()=>{
  it("preserves the brand and founder’s actual story",()=>{
    expect(site.slogan.ru).toBe("Искусство в каждой чашке");
    expect(site.story.ru).toContain("основана в 2024 году");
    expect(site.story.ru).toContain("Қазыбеком");
    expect(site.story.ru).not.toContain("ежедневно");
  });
  it("does not invent prices, reviews or unconfirmed contact details",()=>{
    expect(site.drinks).toEqual([]);expect(site.reviews).toEqual([]);
    expect(site.contacts.address).toBe("");expect(site.contacts.phone).toBe("");
  });
  it("keeps all four locales and transparent Russian fallbacks",()=>{
    expect(locales).toEqual(["ru","kk","en","tr"]);
    for(const locale of locales){expect(isLocale(locale)).toBe(true);expect(ui[locale].menu.length).toBeGreaterThan(0);}
    expect(isLocale("de")).toBe(false);expect(localized(site.slogan,"en")).toBe(site.slogan.ru);
  });
  it("keeps the six distinct owner photographs",()=>{
    expect(site.photos.gallery).toHaveLength(6);
    expect(new Set(site.photos.gallery.map((photo)=>photo.src)).size).toBe(6);
    expect(site.photos.gallery.every((photo)=>photo.src.startsWith("/images/")&&photo.alt.ru.length>10)).toBe(true);
  });
});
describe("WhatsApp CTA",()=>{
  afterEach(()=>{site.contacts.whatsapp="";});
  it("does not render a CTA for a missing or invalid number",()=>{
    for(const value of ["","123","hello","+00000000000"]){site.contacts.whatsapp=value;expect(whatsappUrl("ru")).toBeNull();}
  });
  it("normalizes a confirmed international number and localizes the message",()=>{
    site.contacts.whatsapp="+7 (701) 123-45-67";
    expect(whatsappUrl("ru")).toBe(`https://wa.me/77011234567?text=${encodeURIComponent(ui.ru.message)}`);
    expect(whatsappUrl("tr")).toContain(encodeURIComponent(ui.tr.message));
  });
});

describe("static responsive images",()=>{
 it("keeps generated sizes available for every published photograph",()=>{
  const photos=[site.photos.hero,site.photos.founder,site.photos.training,...site.photos.gallery,...site.culture.map((card)=>card.photo)];
  for(const photo of photos)for(const width of [480,960,1440])expect(existsSync(`public${imageLoader({src:photo.src,width})}`)).toBe(true);
  expect(existsSync(`public${imageLoader({src:"/logo.jpg",width:96})}`)).toBe(true);
 });
});
