import type { Metadata } from "next";
import { localized,site,ui } from "@/lib/content";
import { locales,type Locale,type Page } from "@/types/content";

const configuredUrl=process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const metadata:Metadata={
  metadataBase:new URL(configuredUrl?.length?configuredUrl:"http://localhost:3000"),
  title:{default:site.name,template:`%s · ${site.name}`},
  description:site.slogan.ru,icons:{icon:"/images/brand-96.webp"},
};
export function pageMetadata(locale:Locale,page:Page="home"):Metadata {
  const copy=ui[locale],title=page==="home"?site.name:copy[page],path=`/${locale}${page==="home"?"":`/${page}`}`;
  const description=page==="training"?localized(site.training.body,locale):localized(site.intro,locale);
  return {title:page==="home"?{absolute:title}:title,description,alternates:{canonical:path,languages:Object.fromEntries(locales.map((language)=>[language,`/${language}${page==="home"?"":`/${page}`}`]))},openGraph:{title,description,url:path,type:"website",images:[site.photos.hero.src]},twitter:{card:"summary_large_image",title,description,images:[site.photos.hero.src]}};
}
