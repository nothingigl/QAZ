import { notFound } from "next/navigation";
import { PublicPage } from "@/components/public-page";
import { isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import type { Page } from "@/types/content";
const pages=["menu","founder","training","contact","story"] as const;
export const dynamicParams=false;
export function generateStaticParams(){return pages.map((page)=>({page}));}
function resolvePage(value:string):Page|null{return pages.includes(value as typeof pages[number])?value==="story"?"founder":value as Page:null;}
export async function generateMetadata({params}:{params:Promise<{locale:string;page:string}>}){const {locale,page}=await params;const resolved=resolvePage(page);return isLocale(locale)&&resolved?pageMetadata(locale,resolved):{};}
export default async function InnerPage({params}:{params:Promise<{locale:string;page:string}>}){const {locale,page}=await params;const resolved=resolvePage(page);if(!isLocale(locale)||!resolved)notFound();return <PublicPage locale={locale} page={resolved}/>;}
