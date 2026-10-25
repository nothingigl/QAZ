import { Contact,Culture,Founder,Hero,Menu,Photos,Reviews,Training,Values } from "@/components/sections";
import { SiteShell } from "@/components/site-shell";
import { site,ui } from "@/lib/content";
import type { Locale,Page } from "@/types/content";

export function PublicPage({locale,page="home"}:{locale:Locale;page?:Page}) {
  const business={"@context":"https://schema.org","@type":"CafeOrCoffeeShop",name:site.name,foundingDate:String(site.since),sameAs:[site.contacts.instagram,site.contacts.founderInstagram,site.contacts.map],...(site.contacts.address?{address:site.contacts.address}:{})};
  return <SiteShell locale={locale} page={page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business).replace(/</g,"\\u003c")}}/>
    {locale!=="ru"&&(!site.slogan[locale]||!site.story[locale])&&<p className="locale-notice">{ui[locale].pending}</p>}
    {page==="home"&&<><Hero locale={locale}/><Values locale={locale}/><Founder locale={locale}/><Culture locale={locale}/><Photos locale={locale}/><Training locale={locale}/><Reviews locale={locale}/><Contact locale={locale}/></>}
    {page==="founder"&&<Founder locale={locale} full/>}{page==="training"&&<Training locale={locale} full/>}{page==="menu"&&<Menu locale={locale}/>} {page==="contact"&&<Contact locale={locale} full/>}
  </SiteShell>;
}
