import Link from "next/link";
import { locales, localized, pageCopy, ui } from "@/lib/content";
import type { Locale,SiteSettings } from "@/types/database";

export function Footer({locale,settings}:{locale:Locale;settings:SiteSettings}){
  const copy=ui[locale],extra=pageCopy[locale];
  return <footer className="footer"><div className="container"><p className="footer-wordmark">QAZBEK’S COFFEE.</p><div className="footer-grid"><div><p>{localized(settings.slogan,locale)}</p><small>© 2024–2026 QAZBEK’S COFFEE</small></div><nav aria-label="Footer"><Link href={`/${locale}`}>{copy.nav[0]}</Link><Link href={`/${locale}/menu`}>{copy.nav[1]}</Link><Link href={`/${locale}/founder`}>{extra.founder}</Link><Link href={`/${locale}/training`}>{extra.training}</Link><div className="footer-languages">{locales.map((language)=><Link key={language} href={`/${language}`} lang={language}>{({ru:"Русский",kk:"Қазақша",en:"English",tr:"Türkçe"})[language]}</Link>)}</div></nav><div>{settings.instagram_url&&<a href={settings.instagram_url} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}{settings.founder_instagram_url&&<a href={settings.founder_instagram_url} target="_blank" rel="noopener noreferrer">Instagram Қазыбека ↗</a>}{settings.map_url&&<a href={settings.map_url} target="_blank" rel="noopener noreferrer">2GIS ↗</a>}</div></div></div></footer>;
}
