import { Navigation } from "@/components/navigation";
import { site,ui } from "@/lib/content";
import type { Locale,Page } from "@/types/content";
export function Header({locale,page}:{locale:Locale;page:Page}) {
  const copy=ui[locale];
  const links=[[`/${locale}`,copy.home],[`/${locale}/founder`,copy.founder],[`/${locale}/menu`,copy.menu],[`/${locale}/training`,copy.training],[`/${locale}/contact`,copy.contact]];
  return <Navigation current={`/${locale}${page==="home"?"":`/${page}`}`} locale={locale} links={links} labels={{menu:copy.menu,close:copy.close,languages:copy.languages,route:copy.find}} map={site.contacts.map}/>;
}
