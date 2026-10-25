import "../globals.css";
import { defaultLocale } from "@/lib/content";
export { metadata } from "@/lib/seo";
export default function EntryLayout({children}:{children:React.ReactNode}){return <html lang={defaultLocale}><body>{children}</body></html>;}
