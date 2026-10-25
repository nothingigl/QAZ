import type { Drink, Locale, Photo, Review, Text } from "@/types/content";
export { locales } from "@/types/content";

// CONTENT: edit this file, then run npm run build. Empty translations fall back to Russian.
const text = (ru: string): Text => ({ ru });
const photo = (name: string, alt: string, position = "50% 50%"): Photo => ({ src: `/images/${name}.webp`, alt: text(alt), position });
export const site = {
  name: "QAZBEK’S COFFEE",
  since: 2024,
  slogan: text("Искусство в каждой чашке"),
  intro: text("Классические напитки, точность приготовления и человеческое отношение."),
  story: text("QAZBEK’S COFFEE основана в 2024 году профессиональным бариста Қазыбеком. Он открыл кофейню, чтобы делиться культурой кофе и предлагать качественно приготовленные классические напитки.\n\nҚазыбек продолжает лично работать за кофемашиной и общаться с гостями. Он также обучает молодых людей профессии бариста.\n\nВ основе бренда — классические рецепты, точность приготовления, постоянство качества, уважение к ремеслу, доверие и человеческое отношение. QAZBEK’S COFFEE стремится стать узнаваемым большим брендом, сохраняя качество."),
  training: {
    title: text("Обучение профессии бариста"),
    body: text("Қазыбек обучает молодых людей профессии бариста. Подробности программы, длительности и стоимости можно уточнить у основателя."),
    program: text(""), duration: text(""), cost: text(""), faq: text(""),
  },
  contacts: {
    address: "", hours: "", phone: "", whatsapp: "",
    map: "https://go.2gis.com/ismFT",
    instagram: "https://www.instagram.com/qazbeks_coffee",
    founderInstagram: "https://www.instagram.com/barista_kazybek",
  },
  photos: {
    hero: photo("coffee-and-books", "Кофе с латте-артом и книги в QAZBEK’S COFFEE", "62% 63%"),
    founder: photo("at-the-counter", "Қазыбек за кофейной стойкой", "50% 32%"),
    training: photo("espresso-machine", "Эспрессо-машина на рабочем месте бариста"),
    gallery: [
      photo("entrance-day", "Вход в QAZBEK’S COFFEE днём"),
      photo("coffee-served", "Чашка кофе с латте-артом у стойки"),
      photo("collection-shelf", "Коллекция фигурок на полке кофейни"),
      photo("bar-atmosphere", "Кофейная стойка в тёплом свете"),
      photo("counter-details", "Посуда и детали на полках за стойкой"),
      photo("entrance-evening", "Фирменная надпись на двери кофейни"),
    ],
  },
  // These describe real photographs, not unconfirmed menu items.
  culture: [
    { title: text("Латте-арт"), detail: text("Внимание к каждой детали"), photo: photo("latte-art", "Латте-арт на деревянном столе") },
    { title: text("Кофейный ритуал"), detail: text("Тёплая чашка и время для себя"), photo: photo("coffee-served", "Чашка кофе в руке у стойки") },
    { title: text("Точность приготовления"), detail: text("Уважение к ремеслу бариста"), photo: photo("espresso-machine", "Кофейная машина и чашки") },
  ],
  // Add confirmed menu items and real reviews here; examples and prices are not invented.
  drinks: [] as Drink[],
  reviews: [] as Review[],
};

export const ui = {
  ru: { home:"Главная", menu:"Меню", founder:"История Қазыбека", training:"Обучение бариста", contact:"Контакты", find:"Найти нас", route:"Построить маршрут", storyTitle:"За каждой чашкой — мастерство", culture:"Классика. Качество. Внимание к деталям.", gallery:"Жизнь кофейни", reviews:"Впечатления гостей", reviewsLink:"Посмотреть отзывы в 2ГИС", menuEmpty:"Меню и подтверждённые цены будут опубликованы здесь. Пока можно уточнить ассортимент в Instagram кофейни.", contactsEmpty:"Подробности визита — в подтверждённой карточке кофейни в 2ГИС.", skip:"К содержанию", more:"Подробнее", allMenu:"Открыть меню", instagram:"Instagram кофейни", founderInstagram:"Instagram Қазыбека", languages:"Выбрать язык", close:"Закрыть", previous:"Предыдущее", next:"Следующее", open:"Открыть фото", pending:"Для части текстов пока доступен утверждённый русский оригинал.", values:["Классические рецепты","Точность приготовления","Доверие и тепло"], details:["Кофейная культура с 2024 года","Уважение к ремеслу бариста","Человеческое отношение к гостям"], trainingDetails:["Программа","Длительность","Стоимость","Вопросы и ответы"], whatsapp:"Написать в WhatsApp", message:"Здравствуйте! Хочу узнать об обучении бариста." },
  kk: { home:"Басты бет", menu:"Мәзір", founder:"Қазыбектің тарихы", training:"Бариста оқу", contact:"Байланыс", find:"Бізді табу", route:"Бағыт құру", storyTitle:"Әр кесенің артында — шеберлік", culture:"Классика. Сапа. Әр бөлшекке назар.", gallery:"Кофехананың өмірі", reviews:"Қонақтардың пікірлері", reviewsLink:"2GIS-тегі пікірлер", menuEmpty:"Мәзір мен расталған бағалар осында жарияланады. Әзірге ассортиментті кофехананың Instagram парақшасынан білуге болады.", contactsEmpty:"Келу туралы ақпарат — 2GIS-тегі кофехана парақшасында.", skip:"Мазмұнға өту", more:"Толығырақ", allMenu:"Мәзірді ашу", instagram:"Кофехананың Instagram парақшасы", founderInstagram:"Қазыбектің Instagram парақшасы", languages:"Тілді таңдау", close:"Жабу", previous:"Алдыңғы", next:"Келесі", open:"Суретті ашу", pending:"Кейбір мәтіндер үшін бекітілген орысша түпнұсқа көрсетілген.", values:["Классикалық рецепттер","Дайындау дәлдігі","Сенім мен жылылық"], details:["2024 жылдан бері кофе мәдениеті","Бариста шеберлігіне құрмет","Қонақтарға деген ықылас"], trainingDetails:["Бағдарлама","Ұзақтығы","Құны","Сұрақтар мен жауаптар"], whatsapp:"WhatsApp-қа жазу", message:"Сәлеметсіз бе! Бариста оқу туралы білгім келеді." },
  en: { home:"Home", menu:"Menu", founder:"Kazybek’s story", training:"Barista training", contact:"Visit", find:"Find us", route:"Get directions", storyTitle:"Craft behind every cup", culture:"Classics. Quality. Attention to detail.", gallery:"Life at the coffee shop", reviews:"Guest impressions", reviewsLink:"See reviews on 2GIS", menuEmpty:"The menu and confirmed prices will be published here. You can ask about the selection on our Instagram.", contactsEmpty:"Visit the coffee shop’s confirmed 2GIS page for details.", skip:"Skip to content", more:"Read more", allMenu:"Explore the menu", instagram:"Coffee shop on Instagram", founderInstagram:"Kazybek on Instagram", languages:"Choose language", close:"Close", previous:"Previous", next:"Next", open:"Open photo", pending:"Some content is shown in the approved Russian original.", values:["Classic recipes","Precise preparation","Trust and warmth"], details:["Coffee culture since 2024","Respect for the barista’s craft","A human approach to guests"], trainingDetails:["Program","Duration","Cost","Questions and answers"], whatsapp:"Message on WhatsApp", message:"Hello! I would like to learn about barista training." },
  tr: { home:"Ana sayfa", menu:"Menü", founder:"Kazybek’in hikâyesi", training:"Barista eğitimi", contact:"Ziyaret", find:"Bizi bulun", route:"Yol tarifi al", storyTitle:"Her fincanın ardındaki ustalık", culture:"Klasikler. Kalite. Ayrıntılara özen.", gallery:"Kahve dükkânında yaşam", reviews:"Misafir izlenimleri", reviewsLink:"2GIS yorumları", menuEmpty:"Menü ve onaylanmış fiyatlar burada yayınlanacak. Ürünleri Instagram hesabımızdan sorabilirsiniz.", contactsEmpty:"Ziyaret bilgileri için kahve dükkânının 2GIS sayfasını açın.", skip:"İçeriğe geç", more:"Devamını oku", allMenu:"Menüyü keşfet", instagram:"Kahve dükkânının Instagram hesabı", founderInstagram:"Kazybek’in Instagram hesabı", languages:"Dil seçin", close:"Kapat", previous:"Önceki", next:"Sonraki", open:"Görseli aç", pending:"Bazı içerikler onaylı Rusça metinle gösterilmektedir.", values:["Klasik tarifler","Hassas hazırlık","Güven ve sıcaklık"], details:["2024’ten beri kahve kültürü","Barista zanaatına saygı","Misafirlere sıcak bir yaklaşım"], trainingDetails:["Program","Süre","Ücret","Sorular ve cevaplar"], whatsapp:"WhatsApp’tan yazın", message:"Merhaba! Barista eğitimi hakkında bilgi almak istiyorum." },
} as const;

export const languageNames:Record<Locale,string> = { ru:"Русский", kk:"Қазақша", en:"English", tr:"Türkçe" };
export const defaultLocale:Locale = "ru";
export function isLocale(value:string):value is Locale { return value==="ru"||value==="kk"||value==="en"||value==="tr"; }
export function localized(value:Text,locale:Locale):string { const translated=value[locale];return translated?.length?translated:value.ru; }
export function whatsappUrl(locale:Locale):string|null {
  const digits=site.contacts.whatsapp.replace(/[\s()+.-]/g,"");
  return /^[1-9]\d{7,14}$/.test(digits)?`https://wa.me/${digits}?text=${encodeURIComponent(ui[locale].message)}`:null;
}
