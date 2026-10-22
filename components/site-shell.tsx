import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { pageCopy } from "@/lib/content";
import type { Locale,SiteSettings } from "@/types/database";

export function SiteShell({locale,settings,children}:{locale:Locale;settings:SiteSettings;children:React.ReactNode}){
  return <div className="site-frame"><a href="#content" className="skip-link">К содержанию</a><Header locale={locale} settings={settings}/><main id="content">{children}</main><Footer locale={locale} settings={settings}/>{settings.map_url&&<a className="mobile-route" href={settings.map_url} target="_blank" rel="noopener noreferrer">{pageCopy[locale].route} ↗</a>}</div>;
}
