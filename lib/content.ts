import { providedPhotos } from "@/lib/provided-photos";
import type { Locale, LocalizedText, MenuItem, SiteSettings } from "@/types/database";
export const locales = ["ru", "kk", "en", "tr"] as const;
export const defaultLocale: Locale = locales.includes(process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale) ? process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale : "ru";
export const fixedRussianSlogan = "Искусство в каждой чашке";
export const verifiedStory = [
  "QAZBEK’S COFFEE основана в 2024 году профессиональным бариста Қазыбеком. Он открыл кофейню, чтобы делиться культурой кофе и предлагать качественно приготовленные классические напитки.",
  "Қазыбек продолжает лично работать за кофемашиной и общаться с гостями. Он также обучает молодых людей профессии бариста.",
  "В основе бренда — классические рецепты, точность приготовления, постоянство качества, уважение к ремеслу, доверие и человеческое отношение. QAZBEK’S COFFEE стремится стать узнаваемым большим брендом, сохраняя качество.",
].join("\n\n");
const emptyLocalized = (): LocalizedText => ({ ru: "", kk: "", en: "", tr: "" });
export const fallbackSettings: SiteSettings = {
  blocks: Object.fromEntries(["founder","drinks","gallery","training","reviews","contact"].map((key,index)=>[key,{title:emptyLocalized(),enabled:true,order:index}])) as SiteSettings["blocks"],
  page_seo: Object.fromEntries(["home","founder","training","menu","contact"].map((key)=>[key,{title:emptyLocalized(),description:emptyLocalized()}])) as SiteSettings["page_seo"],
  training_details:Object.fromEntries(["program","duration","cost","faq"].map((key)=>[key,emptyLocalized()])) as SiteSettings["training_details"],
  og_image_path:providedPhotos.hero.path,og_alt:providedPhotos.hero.alt,
  latitude:null,longitude:null,
  id: 1, address: "", hours: "", phone: "", whatsapp: "", map_url: "https://go.2gis.com/ismFT",
  instagram_url: "https://www.instagram.com/qazbeks_coffee?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==",
  founder_instagram_url: "https://www.instagram.com/barista_kazybek?utm_source=ig_web_button_share_sheet&mdxt=ZDNlZDc0MzIxNw==",
  slogan: { ...emptyLocalized(), ru: fixedRussianSlogan }, story: { ...emptyLocalized(), ru: verifiedStory },
  hero_description: { ...emptyLocalized(), ru: "Классические напитки, точность приготовления и человеческое отношение." },
  hero_image_path: providedPhotos.hero.path, hero_alt: providedPhotos.hero.alt, founder_image_path: providedPhotos.founder.path, founder_alt: providedPhotos.founder.alt,
  training_title: { ...emptyLocalized(), ru: "Обучение профессии бариста" },
  training_body: { ...emptyLocalized(), ru: "Қазыбек обучает молодых людей профессии бариста. Подробности обучения публикуются только после подтверждения." },
  training_image_path: providedPhotos.training.path, training_alt: providedPhotos.training.alt,
  seo_title: { ...emptyLocalized(), ru: "QAZBEK’S COFFEE" }, seo_description: { ...emptyLocalized(), ru: "QAZBEK’S COFFEE — искусство в каждой чашке." },
  updated_at: "2026-10-20T00:00:00.000Z",
};
export const ui = {
  ru: { nav:["Главная","Меню","История","Контакты"], menu:"Меню", story:"История бренда", contact:"Контакты", heroKicker:"QAZBEK’S COFFEE · С 2024 ГОДА", heroBody:"Классические напитки, точность приготовления и человеческое отношение — каждый день за кофемашиной.", openMenu:"Открыть меню", craft:["Классические рецепты","Точность приготовления","Доверие и тепло"], menuTitle:"Кофе, приготовленный с уважением к ремеслу", menuEmpty:"Меню и подтверждённые цены скоро появятся здесь.", storyTitle:"За каждой чашкой — мастерство", translationPending:"Перевод ещё не опубликован. Ниже показан утверждённый русский оригинал.", founder:"Instagram основателя", visitTitle:"Найдите QAZBEK’S COFFEE", addressPending:"Точный адрес и часы работы будут опубликованы после подтверждения.", directions:"Открыть в 2ГИС", cafeInstagram:"Instagram кофейни", call:"Позвонить", all:"Все", coffee:"Кофе", tea:"Чай", dessert:"Десерты" },
  kk: { nav:["Басты бет","Мәзір","Тарих","Байланыс"], menu:"Мәзір", story:"Бренд тарихы", contact:"Байланыс", heroKicker:"QAZBEK’S COFFEE · 2024 ЖЫЛДАН БЕРІ", heroBody:"Классикалық сусындар, дайындаудағы дәлдік және адамға деген ықылас.", openMenu:"Мәзірді ашу", craft:["Классикалық рецепттер","Дайындау дәлдігі","Сенім мен жылылық"], menuTitle:"Шеберлікке құрметпен дайындалған кофе", menuEmpty:"Мәзір мен расталған бағалар жақын арада жарияланады.", storyTitle:"Әр кесенің артында — шеберлік", translationPending:"Аударма әлі жарияланбаған. Төменде бекітілген орысша түпнұсқа берілген.", founder:"Құрылтайшының Instagram парақшасы", visitTitle:"QAZBEK’S COFFEE мекенжайы", addressPending:"Нақты мекенжай мен жұмыс уақыты расталғаннан кейін жарияланады.", directions:"2ГИС-те ашу", cafeInstagram:"Кофехананың Instagram парақшасы", call:"Қоңырау шалу", all:"Барлығы", coffee:"Кофе", tea:"Шай", dessert:"Тәттілер" },
  en: { nav:["Home","Menu","Story","Visit"], menu:"Menu", story:"Brand story", contact:"Visit", heroKicker:"QAZBEK’S COFFEE · EST. 2024", heroBody:"Classic drinks, precise preparation and a human approach — every day behind the coffee machine.", openMenu:"Explore the menu", craft:["Classic recipes","Precise preparation","Trust and warmth"], menuTitle:"Coffee prepared with respect for the craft", menuEmpty:"The menu and confirmed prices will be published here soon.", storyTitle:"Craft behind every cup", translationPending:"A translation has not been published yet. The approved Russian original is shown below.", founder:"Founder on Instagram", visitTitle:"Find QAZBEK’S COFFEE", addressPending:"The exact address and opening hours will be published after confirmation.", directions:"Open in 2GIS", cafeInstagram:"Coffee shop on Instagram", call:"Call", all:"All", coffee:"Coffee", tea:"Tea", dessert:"Desserts" },
  tr: { nav:["Ana sayfa","Menü","Hikâye","Ziyaret"], menu:"Menü", story:"Marka hikâyesi", contact:"Ziyaret", heroKicker:"QAZBEK’S COFFEE · 2024’TE KURULDU", heroBody:"Klasik içecekler, hassas hazırlık ve insana değer veren bir yaklaşım.", openMenu:"Menüyü keşfet", craft:["Klasik tarifler","Hassas hazırlık","Güven ve sıcaklık"], menuTitle:"Zanaata saygıyla hazırlanan kahve", menuEmpty:"Menü ve onaylanmış fiyatlar yakında burada yayınlanacak.", storyTitle:"Her fincanın ardındaki ustalık", translationPending:"Çeviri henüz yayınlanmadı. Onaylı Rusça metin aşağıda gösteriliyor.", founder:"Kurucunun Instagram hesabı", visitTitle:"QAZBEK’S COFFEE’yi bulun", addressPending:"Kesin adres ve çalışma saatleri onaylandıktan sonra yayınlanacak.", directions:"2GIS’te aç", cafeInstagram:"Kahve dükkânının Instagram hesabı", call:"Ara", all:"Tümü", coffee:"Kahve", tea:"Çay", dessert:"Tatlılar" },
} as const;
export function isLocale(value:string):value is Locale{return locales.includes(value as Locale)}
export function localized(value:LocalizedText,locale:Locale):string{return value[locale]||value.ru}
export function imageUrl(item:MenuItem,baseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL):string|null{return storageUrl(item.image_path,baseUrl)}
export function storageUrl(path:string|null,baseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL):string|null{return path&&/^\/images\/[a-z0-9-]+\.webp$/.test(path)?path:path&&baseUrl?`${baseUrl.replace(/\/$/,"")}/storage/v1/object/public/menu-images/${path}`:null}

export const pageCopy = {
  ru:{find:"Найти нас",founder:"История Қазыбека",culture:"Классика. Качество. Внимание к деталям.",gallery:"Жизнь кофейни",training:"Обучение бариста",trainingLink:"Подробнее об обучении",reviews:"Отзывы гостей",reviews2gis:"Посмотреть отзывы в 2ГИС",route:"Построить маршрут",openImage:"Открыть изображение",close:"Закрыть",previous:"Предыдущее",next:"Следующее",menu:"Меню",languages:"Выбрать язык"},
  kk:{find:"Бізді табу",founder:"Қазыбектің тарихы",culture:"Классика. Сапа. Әр бөлшекке назар.",gallery:"Кофехананың өмірі",training:"Бариста мамандығын үйрену",trainingLink:"Оқу туралы толығырақ",reviews:"Қонақтардың пікірлері",reviews2gis:"2GIS-тегі пікірлер",route:"Бағыт құру",openImage:"Суретті ашу",close:"Жабу",previous:"Алдыңғы",next:"Келесі",menu:"Мәзір",languages:"Тілді таңдау"},
  en:{find:"Find us",founder:"Kazybek’s story",culture:"Classics. Quality. Attention to detail.",gallery:"Life at the coffee shop",training:"Barista training",trainingLink:"About the training",reviews:"Guest reviews",reviews2gis:"See reviews on 2GIS",route:"Get directions",openImage:"Open image",close:"Close",previous:"Previous",next:"Next",menu:"Menu",languages:"Choose language"},
  tr:{find:"Bizi bulun",founder:"Kazybek’in hikâyesi",culture:"Klasikler. Kalite. Ayrıntılara özen.",gallery:"Kahve dükkânında yaşam",training:"Barista eğitimi",trainingLink:"Eğitim hakkında",reviews:"Misafir yorumları",reviews2gis:"2GIS yorumları",route:"Yol tarifi al",openImage:"Görseli aç",close:"Kapat",previous:"Önceki",next:"Sonraki",menu:"Menü",languages:"Dil seçin"},
} as const;
