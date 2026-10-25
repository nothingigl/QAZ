import { notFound } from "next/navigation";
import { PublicPage } from "@/components/public-page";
import { isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return isLocale(locale)?pageMetadata(locale):{};}
export default async function Home({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <PublicPage locale={locale}/>;}
