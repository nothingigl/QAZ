import { ContactSection,DrinksSection,FounderSection,GallerySection,Hero,MenuSection,ReviewsSection,TrainingSection } from "@/components/sections";
import { SiteShell } from "@/components/site-shell";
import { getPublicContent } from "@/lib/data";
import type { BlockKey,Locale } from "@/types/database";

type Page="home"|"menu"|"founder"|"training"|"contact";
export async function PublicPage({locale,page="home"}:{locale:Locale;page?:Page}){
  const {settings,items,gallery,reviews}=await getPublicContent();
  const business={"@context":"https://schema.org","@type":"CafeOrCoffeeShop",name:"QAZBEK’S COFFEE",foundingDate:"2024",sameAs:[settings.instagram_url,settings.founder_instagram_url,settings.map_url].filter(Boolean),...(settings.address?{address:settings.address}:{})};
  return <SiteShell locale={locale} settings={settings}>{locale!=="ru"&&(!settings.slogan[locale]||!settings.story[locale]||!settings.training_body[locale])&&<p className="locale-notice">{({kk:"Кейбір мәтіндер орыс тілінде берілген: аудармасы әлі жарияланбаған.",en:"Some content is shown in Russian while approved translations are pending.",tr:"Onaylı çeviriler beklenirken bazı içerikler Rusça gösterilmektedir.",ru:""})[locale]}</p>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business).replace(/</g,"\\u003c")}}/>
    {page==="home"&&<><Hero locale={locale} settings={settings}/>{(Object.keys(settings.blocks) as BlockKey[]).filter((key)=>settings.blocks[key].enabled).sort((a,b)=>settings.blocks[a].order-settings.blocks[b].order).map((key)=>{const sections={founder:<FounderSection locale={locale} settings={settings}/>,drinks:<DrinksSection locale={locale} items={items} settings={settings}/>,gallery:<GallerySection locale={locale} items={gallery} settings={settings}/>,training:<TrainingSection locale={locale} settings={settings}/>,reviews:<ReviewsSection locale={locale} reviews={reviews} settings={settings}/>,contact:<ContactSection locale={locale} settings={settings}/>};return <div key={key}>{sections[key]}</div>;})}</>}
    {page==="menu"&&<MenuSection locale={locale} items={items}/>} {page==="founder"&&<FounderSection locale={locale} settings={settings} full/>} {page==="training"&&<TrainingSection locale={locale} settings={settings} full/>} {page==="contact"&&<ContactSection locale={locale} settings={settings} full/>}
  </SiteShell>;
}
