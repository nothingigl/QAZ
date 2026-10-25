import { languageNames,localized,site,ui } from "@/lib/content";
import { locales,type Locale } from "@/types/content";
export function Footer({locale}:{locale:Locale}) {
  const copy=ui[locale];
  return <footer className="footer"><div className="footer-top"><a href={`/${locale}`} className="footer-name">QAZBEK’S COFFEE.</a><p>{localized(site.slogan,locale)}</p></div><div className="footer-links"><nav><a href={`/${locale}/founder`}>{copy.founder}</a><a href={`/${locale}/training`}>{copy.training}</a><a href={`/${locale}/menu`}>{copy.menu}</a></nav><nav><a href={site.contacts.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href={site.contacts.founderInstagram} target="_blank" rel="noopener noreferrer">{copy.founderInstagram} ↗</a><a href={site.contacts.map} target="_blank" rel="noopener noreferrer">2GIS ↗</a></nav><nav>{locales.map((language)=><a key={language} href={`/${language}`} lang={language}>{languageNames[language]}</a>)}</nav></div><small>© {site.since}–{new Date().getFullYear()} {site.name}</small></footer>;
}
