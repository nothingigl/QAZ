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
  googleMapsUrl: string;
  promoAppUrl: string;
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
    googleMapsLabel: string;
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
  googleMapsUrl:
    "https://www.google.com/maps/place/Qazbek's+coffee,+11-+%D1%83%D0%BB%D0%B8%D1%86%D0%B0+31%2F1,+%D0%A2%D1%83%D1%80%D0%BA%D0%B5%D1%81%D1%82%D0%B0%D0%BD+161200/@43.2739223,68.3435064,17z/data=!4m6!3m5!1s0x4200c161c2ac0a4f:0x772eaa4df62673e8!8m2!3d43.2739223!4d68.3435064!16s%2Fg%2F11l_46sdcj",
  promoAppUrl: "https://appqazbeks-coffee.vercel.app",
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
    ru: "Туркестан, Жаңа қала, 11-ул. 31/1",
    kk: "Түркістан, Жаңа қала, 11-көше, 31/1",
    en: "Turkestan, Zhana Qala, 11th St, 31/1",
    tr: "Türkistan, Jana Qala, 11. Sokak, 31/1",
    twoGisLabel: "QAZBEK’S COFFEE на карте 2GIS",
    googleMapsLabel: "QAZBEK’S COFFEE в Google Maps",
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
