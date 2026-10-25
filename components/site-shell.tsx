import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site,ui } from "@/lib/content";
import type { Locale,Page } from "@/types/content";
export function SiteShell({locale,page,children}:{locale:Locale;page:Page;children:React.ReactNode}) {
  return <div className="site-frame"><a href="#content" className="skip-link">{ui[locale].skip}</a><Header locale={locale} page={page}/><main id="content">{children}</main><Footer locale={locale}/><a className="mobile-route" href={site.contacts.map} target="_blank" rel="noopener noreferrer">{ui[locale].route} ↗</a></div>;
}
