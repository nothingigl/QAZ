import Image from "next/image";
import { Gallery } from "@/components/gallery";
import { localized,site,ui,whatsappUrl } from "@/lib/content";
import type { Locale,Photo } from "@/types/content";

export function Media({photo,locale,priority=false,compact=false}:{photo:Photo;locale:Locale;priority?:boolean;compact?:boolean}) {
  return <Image src={compact?photo.src.replace(/\.webp$/,"-strip.webp"):photo.src} unoptimized={compact} alt={localized(photo.alt,locale)} fill loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} sizes="(max-width: 700px) 100vw, 50vw" style={{objectPosition:photo.position}}/>;
}
export function External({href,children,className="button"}:{href:string;children:React.ReactNode;className?:string}) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span aria-hidden>↗</span></a>;
}
export function Hero({locale}:{locale:Locale}) {
  const copy=ui[locale];
  return <section className="hero"><div className="hero-media"><Media photo={site.photos.hero} locale={locale} priority/></div><div className="hero-copy"><p className="eyebrow">QAZBEK’S COFFEE · EST. {site.since}</p><h1 lang={site.slogan[locale]?locale:"ru"}>{localized(site.slogan,locale)===site.slogan.ru?<><span>Искусство</span><span>в каждой чашке.</span></>:localized(site.slogan,locale)}</h1><p className="hero-description">{localized(site.intro,locale)}</p><div className="actions"><a href="#contact" className="button">{copy.find} <span aria-hidden>↗</span></a><a href={`/${locale}/menu`} className="text-link">{copy.allMenu}</a></div><p className="hero-note"><span aria-hidden>◉</span> {copy.details[0]}</p></div></section>;
}
export function Values({locale}:{locale:Locale}) {
  const copy=ui[locale],photos=[site.culture[0].photo,site.photos.training,site.photos.gallery[3]];
  return <div className="values">{copy.values.map((value,index)=><a href={`/${locale}/${index===1?"training":"founder"}`} key={value}><Media photo={photos[index]} locale={locale} compact/><div><strong>{value}</strong><span>{copy.details[index]}</span></div><b aria-hidden>↗</b></a>)}</div>;
}
export function Founder({locale,full=false}:{locale:Locale;full?:boolean}) {
  const copy=ui[locale],story=localized(site.story,locale);
  return <section className={`founder section ${full?"inner-page":""}`}><div className="founder-copy"><p className="eyebrow">QAZBEK’S COFFEE · 2024</p>{full?<h1>{copy.founder}</h1>:<h2>{copy.storyTitle}</h2>}<div className="prose">{(full?story:story.split("\n\n").slice(0,2).join("\n\n")).split("\n\n").map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</div><div className="actions"><a href={`/${locale}/${full?"training":"founder"}`} className="text-link">{full?copy.training:copy.founder} <span aria-hidden>→</span></a>{full&&<a href={`/${locale}/contact`} className="text-link">{copy.find}</a>}</div></div><div className="founder-photo"><Media photo={site.photos.founder} locale={locale}/></div></section>;
}
export function Culture({locale}:{locale:Locale}) {
  const copy=ui[locale],featured=site.drinks.filter((drink)=>drink.featured).slice(0,3);
  const cards=featured.length?featured.map((drink)=>({title:drink.name,detail:drink.description,photo:drink.photo})):site.culture;
  return <section className="culture section"><div className="section-title"><div><p className="eyebrow">QAZBEK’S COFFEE</p><h2>{copy.culture}</h2></div><a className="text-link" href={`/${locale}/menu`}>{copy.allMenu} ↗</a></div><div className="culture-grid">{cards.map((card)=><article className="culture-card" key={card.photo.src}><Media photo={card.photo} locale={locale}/><div><h3>{localized(card.title,locale)}</h3><p>{localized(card.detail,locale)}</p></div></article>)}</div></section>;
}
export function Photos({locale}:{locale:Locale}) {
  const copy=ui[locale];
  return <section className="photos section"><div className="section-title"><div><p className="eyebrow">QAZBEK’S COFFEE</p><h2>{copy.gallery}</h2></div><External href={site.contacts.instagram} className="text-link">Instagram</External></div><Gallery photos={site.photos.gallery.map((photo)=>({src:photo.src,alt:localized(photo.alt,locale)}))} labels={{open:copy.open,close:copy.close,previous:copy.previous,next:copy.next}}/></section>;
}
export function Training({locale,full=false}:{locale:Locale;full?:boolean}) {
  const copy=ui[locale],whatsapp=whatsappUrl(locale);
  return <section className={`training section ${full?"inner-page":""}`}><div className="training-photo"><Media photo={site.photos.training} locale={locale}/></div><div className="training-copy"><p className="eyebrow">QAZBEK’S COFFEE · BARISTA</p>{full?<h1>{localized(site.training.title,locale)}</h1>:<h2>{localized(site.training.title,locale)}</h2>}<p>{localized(site.training.body,locale)}</p>{full&&(["program","duration","cost","faq"] as const).map((key,index)=>localized(site.training[key],locale)&&<div className="training-detail" key={key}><h2>{copy.trainingDetails[index]}</h2><p>{localized(site.training[key],locale)}</p></div>)}<div className="actions"><External href={whatsapp??site.contacts.founderInstagram} className="button button-light">{whatsapp?copy.whatsapp:copy.founderInstagram}</External><a className="text-link" href={`/${locale}/${full?"founder":"training"}`}>{full?copy.founder:copy.more} →</a></div></div></section>;
}
export function Reviews({locale}:{locale:Locale}) {
  const copy=ui[locale];
  return <section className="reviews section"><div className="section-title"><div><p className="eyebrow">QAZBEK’S COFFEE</p><h2>{copy.reviews}</h2></div><External href={site.contacts.map}>{copy.reviewsLink}</External></div>{site.reviews.length>0&&<div className="review-grid">{site.reviews.map((review)=><article key={review.url}><blockquote>{localized(review.text,locale)}</blockquote><strong>{review.author}</strong><External href={review.url} className="text-link">{review.source}</External>{review.date&&<time dateTime={review.date}>{new Intl.DateTimeFormat(locale).format(new Date(`${review.date}T00:00:00`))}</time>}{review.rating&&<span>{review.rating}/5</span>}</article>)}</div>}</section>;
}
export function Contact({locale,full=false}:{locale:Locale;full?:boolean}) {
  const copy=ui[locale],contacts=site.contacts;
  return <section id="contact" className={`contact section ${full?"inner-page":""}`}><div><p className="eyebrow">QAZBEK’S COFFEE</p>{full?<h1>{copy.find}</h1>:<h2>{copy.find}</h2>}<p>{contacts.address||copy.contactsEmpty}</p>{contacts.hours&&<p>{contacts.hours}</p>}{contacts.phone&&<a href={`tel:${contacts.phone.replace(/[^+0-9]/g,"")}`}>{contacts.phone}</a>}</div><div className="contact-links"><External href={contacts.map}>{copy.route}</External><External href={contacts.instagram} className="text-link">{copy.instagram}</External></div></section>;
}
export function Menu({locale}:{locale:Locale}) {
  const copy=ui[locale];
  return <section className="menu-page section inner-page"><p className="eyebrow">QAZBEK’S COFFEE</p><h1>{copy.menu}</h1>{site.drinks.length?<div className="menu-grid">{site.drinks.map((drink)=><article key={drink.photo.src}><div className="menu-photo"><Media photo={drink.photo} locale={locale}/></div><div className="menu-name"><h2>{localized(drink.name,locale)}</h2>{drink.price!==undefined&&<strong>{new Intl.NumberFormat(locale).format(drink.price)} ₸</strong>}</div><p>{localized(drink.description,locale)}</p></article>)}</div>:<div className="empty-menu"><div className="empty-menu-photo"><Media photo={site.culture[0].photo} locale={locale}/></div><div><p>{copy.menuEmpty}</p><External href={site.contacts.instagram}>{copy.instagram}</External></div></div>}</section>;
}
