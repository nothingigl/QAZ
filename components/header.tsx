import { Logo } from "@/components/logo";
import { Navigation } from "@/components/navigation";
import { pageCopy,ui } from "@/lib/content";
import type { Locale,SiteSettings } from "@/types/database";
export function Header({locale,settings}:{locale:Locale;settings:SiteSettings}){
 const copy=ui[locale],extra=pageCopy[locale];
 const links=[[`/${locale}`,copy.nav[0]],[`/${locale}/menu`,copy.nav[1]],[`/${locale}/founder`,extra.founder],[`/${locale}/training`,extra.training],[`/${locale}/contact`,copy.nav[3]]];
 return <Navigation socialLinks={[settings.instagram_url,settings.map_url]} locale={locale} links={links} extra={{menu:extra.menu,close:extra.close,languages:extra.languages}} logo={<Logo locale={locale}/>}/>;
}
