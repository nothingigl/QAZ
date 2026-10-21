import Link from "next/link";
import { AdminShell } from "@/components/admin/shell";
import { ReorderButtons,DeleteGalleryForm,DeleteReviewForm,DeleteItemForm,GalleryForm,ReviewForm,SettingsForm } from "@/components/admin/forms";
import { SetupNotice } from "@/components/admin/setup-notice";
import { fallbackSettings,locales } from "@/lib/content";
import { requireAdmin } from "@/lib/supabase/auth";
import { getSupabaseConfig } from "@/lib/supabase/env";

export const dynamic="force-dynamic";
export default async function AdminPage(){
  if(!getSupabaseConfig())return <SetupNotice/>;
  const{supabase,user}=await requireAdmin();
  const[settingsResult,itemsResult,galleryResult,reviewsResult]=await Promise.all([
    supabase.from("site_settings").select("*").eq("id",1).maybeSingle(),supabase.from("menu_items").select("*").order("sort_order"),supabase.from("gallery_items").select("*").order("sort_order"),supabase.from("reviews").select("*").order("sort_order"),
  ]);
  if([settingsResult,itemsResult,galleryResult,reviewsResult].some((result)=>result.error))throw new Error("Не удалось загрузить CMS. Примените все миграции Supabase по порядку.");
  const settings=settingsResult.data??fallbackSettings,items=itemsResult.data??[],gallery=galleryResult.data??[],reviews=reviewsResult.data??[];
  const missing=[!settings.address&&"адрес",!settings.hours&&"часы",!settings.whatsapp&&"WhatsApp",!settings.hero_image_path&&"hero-фото",!settings.founder_image_path&&"фото основателя",gallery.filter((item)=>item.is_published).length!==6&&"ровно 6 фото галереи",!process.env.DGIS_MAPGL_KEY&&"ключ карты отсутствует (работает ссылка 2ГИС)"].filter(Boolean);
  const translated=locales.slice(1).map((locale)=>({locale,ready:Boolean(settings.slogan[locale]&&settings.story[locale]&&settings.training_body[locale])}));
  return <AdminShell email={user.email??"admin"}><div className="admin-hero"><div><p className="eyebrow">CMS · один администратор</p><h1 className="admin-title">Обзор</h1></div><Link className="text-link" href="/ru" target="_blank">Открыть сайт ↗</Link></div>
    <section className="admin-summary"><div><strong>{items.length}</strong><span>напитков</span></div><div><strong>{gallery.filter((item)=>item.is_published).length}/6</strong><span>фото опубликовано</span></div><div><strong>{reviews.filter((item)=>item.is_published).length}</strong><span>отзывов</span></div></section>
    {missing.length>0&&<aside className="admin-warning"><strong>Нужно заполнить:</strong> {missing.join(", ")}.</aside>}
    <div className="translation-status">{translated.map(({locale,ready})=><span key={locale} className={ready?"ready":"missing"}>{locale.toUpperCase()} · {ready?"готово":"не переведено"}</span>)}</div>
    <nav className="admin-jumps"><a href="#content">Главная и SEO</a><a href="#drinks">Напитки</a><a href="#gallery">Галерея</a><a href="#reviews">Отзывы</a><a href="#contacts">Контакты</a></nav>
    <section id="drinks" className="admin-section"><div className="admin-section-head"><h2>Напитки</h2><Link className="button" href="/admin/menu/new">Добавить</Link></div><div className="admin-list">{items.length?items.map((item)=><div key={item.id}><div><strong>{item.name.ru}</strong><span>{item.price===null?"без цены":`${item.price.toLocaleString("ru-RU")} ₸`} · {item.is_published?"опубликовано":"черновик"}{item.is_featured?" · на главной":""}</span></div><Link className="small-button" href={`/admin/menu/${item.id}`}>Изменить</Link><ReorderButtons id={item.id} table="menu_items"/><DeleteItemForm id={item.id}/></div>):<p>Позиций пока нет.</p>}</div></section>
    <section id="gallery" className="admin-section"><h2>Галерея</h2><p>На главной публикуются первые шесть изображений по порядку. Alt-текст на русском обязателен.</p><details><summary>Добавить изображение</summary><GalleryForm/></details>{gallery.map((item)=><details key={item.id}><summary>{item.alt.ru} · {item.is_published?"опубликовано":"черновик"}</summary><ReorderButtons id={item.id} table="gallery_items"/><GalleryForm item={item}/><DeleteGalleryForm id={item.id}/></details>)}</section>
    <section id="reviews" className="admin-section"><h2>Отзывы</h2><p>Добавляйте только реальные отзывы со ссылкой на первоисточник.</p><details><summary>Добавить отзыв</summary><ReviewForm/></details>{reviews.map((review)=><details key={review.id}><summary>{review.author} · {review.source} · {review.is_published?"опубликовано":"черновик"}</summary><ReorderButtons id={review.id} table="reviews"/><ReviewForm review={review}/><DeleteReviewForm id={review.id}/></details>)}</section>
    <section id="content" className="admin-section"><h2>Главная, основатель, обучение, контакты и SEO</h2><p>Поля без подтверждения оставляйте пустыми. Переводы публикуются только после ручного заполнения.</p><SettingsForm settings={settings}/></section>
  </AdminShell>;
}
