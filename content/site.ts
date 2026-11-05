export interface SiteConfig {
  name: string;
  founder: string;
  yearEstablished: number;
  slogan: string;
  instagram: {
    coffee: string;
    founder: string;
  };
  twoGisUrl: string;
  phone: string;
  whatsappNumber: string; // Real verified number from the front door: +77716378979
  openingHours: {
    daily: string;
    ru: string;
    kk: string;
    en: string;
    tr: string;
  };
  address: {
    ru: string;
    kk: string;
    en: string;
    tr: string;
    twoGisLabel: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "QAZBEK’S COFFEE",
  founder: "Қазыбек",
  yearEstablished: 2024,
  slogan: "Искусство в каждой чашке.",
  instagram: {
    coffee: "https://www.instagram.com/qazbeks_coffee?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==",
    founder: "https://www.instagram.com/barista_kazybek?utm_source=ig_web_button_share_sheet&mdxt=ZDNlZDc0MzIxNw==",
  },
  twoGisUrl: "https://go.2gis.com/ismFT",
  phone: "+7 771 637 89 79",
  whatsappNumber: "77716378979",
  openingHours: {
    daily: "8:00 – 22:00",
    ru: "Ежедневно 8:00 – 22:00 (без выходных)",
    kk: "Күн сайын 8:00 – 22:00 (демалыссыз)",
    en: "Daily 8:00 – 22:00 (7 days a week)",
    tr: "Her gün 8:00 – 22:00 (Haftanın 7 günü)",
  },
  address: {
    ru: "Казахстан · Точный маршрут доступен в 2GIS",
    kk: "Қазақстан · 2GIS арқылы дәл бағытты көру",
    en: "Kazakhstan · Exact route available in 2GIS",
    tr: "Kazakistan · Tam konum 2GIS haritasında",
    twoGisLabel: "QAZBEK’S COFFEE на карте 2GIS",
  },
};

export function getWhatsAppLink(locale: string = "ru"): string {
  const messages: Record<string, string> = {
    ru: "Здравствуйте! Хочу узнать об обучении бариста в QAZBEK’S COFFEE.",
    kk: "Сәлеметсіз бе! QAZBEK’S COFFEE-де бариста курсы туралы білгім келеді.",
    en: "Hello! I would like to learn more about the barista training at QAZBEK’S COFFEE.",
    tr: "Merhaba! QAZBEK’S COFFEE barista eğitimi hakkında bilgi almak istiyorum.",
  };

  const text = encodeURIComponent(messages[locale] || messages.ru);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
