export type Locale = "ru" | "kk" | "en" | "tr";

export interface Translations {
  common: {
    est: string;
    brandName: string;
    tagline: string;
    founderName: string;
    routeButton: string;
    whatsAppInquiry: string;
    instagramFollow: string;
    openDaily: string;
    contactFounder: string;
    readMore: string;
    backToHome: string;
    viewAllPhotos: string;
    showLessPhotos: string;
    photoCount: string;
    close: string;
    next: string;
    prev: string;
  };
  nav: {
    home: string;
    story: string;
    culture: string;
    gallery: string;
    training: string;
    contacts: string;
  };
  hero: {
    badge: string;
    headlinePart1: string;
    headlinePart2: string;
    supporting: string;
    ctaRoute: string;
    ctaStory: string;
    craftNote: string;
    statusOpen: string;
  };
  founderTeaser: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    p1: string;
    p2: string;
    quote: string;
    cta: string;
  };
  culture: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    philosophyTitle: string;
    philosophyText: string;
    drinksTitle: string;
    drinksNote: string;
    drinks: Array<{
      name: string;
      category: string;
      notes: string;
      image: string;
    }>;
  };
  gallery: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    exhibitionNote: string;
    filterAll: string;
    filterDrinks: string;
    filterCraft: string;
    filterSpace: string;
    filterCulture: string;
  };
  trainingTeaser: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    p1: string;
    highlights: string[];
    cta: string;
    whatsAppCta: string;
  };
  reviews: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    notice: string;
    twoGisAction: string;
  };
  contacts: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    instaLabel: string;
    mapLabel: string;
    mapNotice: string;
    routeCta: string;
  };
  footer: {
    quote: string;
    rights: string;
    craftDeclaration: string;
    privacyNotice: string;
  };
  storyPage: {
    heroTag: string;
    heroHeadline: string;
    p1: string;
    p2: string;
    p3: string;
    principle1Title: string;
    principle1Desc: string;
    principle2Title: string;
    principle2Desc: string;
    principle3Title: string;
    principle3Desc: string;
    quoteTitle: string;
    quoteText: string;
    ctaTraining: string;
  };
  trainingPage: {
    heroTag: string;
    heroHeadline: string;
    intro: string;
    formatTitle: string;
    formatDesc: string;
    modulesTitle: string;
    modules: Array<{
      title: string;
      desc: string;
    }>;
    mentorTitle: string;
    mentorDesc: string;
    inquiryTitle: string;
    inquiryNotice: string;
    whatsAppButton: string;
    instaFallback: string;
  };
}

export const translations: Record<Locale, Translations> = {
  ru: {
    common: {
      est: "ОСНОВАНО В 2024 ГОДУ",
      brandName: "QAZBEK’S COFFEE",
      tagline: "Искусство в каждой чашке.",
      founderName: "Қазыбек",
      routeButton: "Построить маршрут",
      whatsAppInquiry: "Написать в WhatsApp",
      instagramFollow: "Instagram кофейни",
      openDaily: "Ежедневно 8:00 – 22:00 (без выходных)",
      contactFounder: "Связаться с основателем",
      readMore: "Читать историю",
      backToHome: "На главную",
      viewAllPhotos: "Смотреть все фотографии архива (22)",
      showLessPhotos: "Свернуть галерею",
      photoCount: "фото",
      close: "Закрыть",
      next: "Вперед",
      prev: "Назад",
    },
    nav: {
      home: "Главная",
      story: "История",
      culture: "Культура кофе",
      gallery: "Галерея",
      training: "Обучение",
      contacts: "Контакты",
    },
    hero: {
      badge: "КОФЕЙНОЕ АТЕЛЬЕ · КАЗАХСТАН",
      headlinePart1: "ИСКУССТВО",
      headlinePart2: "В КАЖДОЙ ЧАШКЕ.",
      supporting: "Кофе, в котором важна каждая деталь. Пространство спокойствия, классического ремесла и живого диалога.",
      ctaRoute: "Построить маршрут в 2GIS",
      ctaStory: "История создателя",
      craftNote: "Шеф-бариста лично готовит каждую чашку",
      statusOpen: "Открыто сейчас · до 22:00",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "ЧЕЛОВЕК ЗА СТОЙКОЙ",
      headline: "Бариста, для которого кофе — призвание",
      subheadline: "В 2024 году Қазыбек открыл независимое кофейное пространство, где лично варит кофе каждый день.",
      p1: "В эпоху конвейерных сетей Қазыбек выбрал другой путь: оставаться за барной стойкой, чувствовать температуру молока руками, настраивать помол под сегодняшнюю влажность и знать вкус каждого гостя.",
      p2: "Здесь нет безликих стандартов. Каждая чашка — это личная ответственность мастера, диалог и стремление к кристальной чистоте вкуса.",
      quote: "«Я не просто управляю кофейней — я варю ваш кофе своими руками.»",
      cta: "Узнать историю Қазыбека",
    },
    culture: {
      sectionNum: "02",
      sectionTag: "ФИЛОСОФИЯ И НАПИТКИ",
      headline: "Классическая кофейная культура без компромиссов",
      subheadline: "Спешелти-зерно, бережная экстракция и аутентичные напитки из оригинального меню.",
      philosophyTitle: "Стандарты ремесла",
      philosophyText: "Мы работаем с микролотами из Эфиопии, Гватемалы и Бразилии (Cerrado Mineiro). Двухгруппная профессиональная эспрессо-машина откалибрована на 1.10 бар и 121°C для извлечения тончайших цветочных и фруктовых дескрипторов.",
      drinksTitle: "Оригинальные напитки ателье",
      drinksNote: "* Напитки готовятся из свежеобжаренного спешелти-зерна. Наличие сезонных микролотов уточняйте у бариста.",
      drinks: [
        {
          name: "Авторский Бамбл",
          category: "Холодные напитки",
          notes: "Слоеный баланс свежевыжатого сока и плотного двойного эспрессо",
          image: "/images/drinks/bumble-coffee.jpg",
        },
        {
          name: "Шелковый Капучино",
          category: "Классика с молоком",
          notes: "Микропена идеальной сладости с филигранным латте-артом «Пегас»",
          image: "/images/hero/hero-latte-art.jpg",
        },
        {
          name: "Фильтр V60 Pour-Over",
          category: "Ручное заваривание",
          notes: "Чистая чашка: цветочные оттенки жасмина, бергамота и цитрусовая кислинка",
          image: "/images/drinks/v60-filter.jpg",
        },
        {
          name: "Эспрессо Премиум",
          category: "Чистый экстракт",
          notes: "Плотное тело, ноты темного шоколада, фундука и карамельное послевкусие",
          image: "/images/drinks/espresso-machine.jpg",
        },
      ],
    },
    gallery: {
      sectionNum: "03",
      sectionTag: "ЭКСПОЗИЦИЯ АТЕЛЬЕ",
      headline: "Атмосфера в объективе",
      subheadline: "Подлинные кадры из жизни кофейни: детали бара, гости, искусство и книги.",
      exhibitionNote: "Все кадры сделаны в пространстве QAZBEK'S COFFEE в Казахстане.",
      filterAll: "Все кадры",
      filterDrinks: "Напитки",
      filterCraft: "Ремесло",
      filterSpace: "Пространство",
      filterCulture: "Культура",
    },
    trainingTeaser: {
      sectionNum: "04",
      sectionTag: "ПЕРЕДАЧА МАСТЕРСТВА",
      headline: "Индивидуальное обучение бариста",
      subheadline: "Практический курс один на один с шеф-бариста Қазыбеком за рабочей стойкой.",
      p1: "Қазыбек лично обучает тех, кто хочет освоить профессию с нуля или отточить технику: от калибровки эспрессо и химии молока до каппинга и ручных методов заваривания.",
      highlights: [
        "Работа за настоящей коммерческой эспрессо-машиной",
        "Постановка рук при взбивании шелковистой микропены и латте-арт",
        "Развитие сенсорного восприятия по колесу вкусов SCA",
        "Индивидуальный график и личное внимание основателя",
      ],
      cta: "Подробнее о программе",
      whatsAppCta: "Узнать детали в WhatsApp",
    },
    reviews: {
      sectionNum: "05",
      sectionTag: "ОТЗЫВЫ ГОСТЕЙ",
      headline: "Впечатления тех, кто зашел на чашку",
      subheadline: "Мы ценим честное мнение каждого посетителя и открыты для обратной связи.",
      notice: "Мы принципиально не публикуем вымышленные отзывы. Реальные оценки и впечатления наших гостей вы можете увидеть в независимом геосервисе 2GIS.",
      twoGisAction: "Читать отзывы и оценки в 2GIS",
    },
    contacts: {
      sectionNum: "06",
      sectionTag: "КАК НАС НАЙТИ",
      headline: "Приходите за своим лучшим кофе",
      subheadline: "Мы ждем вас ежедневно. Вход в кофейню наполнен теплым светом и ароматом свежего помола.",
      hoursLabel: "Режим работы",
      hoursValue: "Ежедневно: 8:00 – 22:00 (без выходных)",
      phoneLabel: "Телефон / WhatsApp",
      instaLabel: "Instagram",
      mapLabel: "Навигация",
      mapNotice: "Используйте 2GIS для построения оптимального пешеходного или автомобильного маршрута прямо до дверей кофейни.",
      routeCta: "Построить маршрут в 2GIS",
    },
    footer: {
      quote: "«Искусство в каждой чашке.»",
      rights: "Все права защищены.",
      craftDeclaration: "QAZBEK’S COFFEE · Независимое кофейное ателье, основанное бариста Қазыбеком в 2024 году.",
      privacyNotice: "Сайт уважает вашу приватность: мы не используем рекламные трекеры и куки сторонних сервисов.",
    },
    storyPage: {
      heroTag: "ИСТОРИЯ ОСНОВАТЕЛЯ",
      heroHeadline: "Қазыбек: путь от любви к кофе к собственному ателье",
      p1: "QAZBEK’S COFFEE зародился не из бизнес-плана сетевой экспансии, а из глубокого уважения к профессии бариста. Основатель проекта, Қазыбек, посвятил годы изучению зерна, физики экстракции и тонкостей взаимодействия с людьми.",
      p2: "В 2024 году его мечта обрела физическое воплощение: уютное светлое пространство в Казахстане, где на полках соседствуют редкие лоты спешелти-кофе, бюст Давида, томики Орхана Памука и Ремарка, а за кофемашиной всегда стоит сам создатель.",
      p3: "Для Қазыбека кофейня — это продолжение дома. Здесь знают, какой кофе вы любите, уважают тишину тех, кто работает за ноутбуком, и искренне радуются открытому диалогу.",
      principle1Title: "Честность в каждой граммовке",
      principle1Desc: "Мы не экономим на зерне и не маскируем дефекты сиропами. В основе — зерно высочайшего грейда и честный диалог о вкусе.",
      principle2Title: "Личное присутствие",
      principle2Desc: "Основатель не управляет заведением из кабинета. Он ежедневно встречает гостей и лично отвечает за каждую чашку.",
      principle3Title: "Культура и среда",
      principle3Desc: "Книги на родном и мировых языках, колесо вкусов на стене, теплое дерево и живой свет создают пространство, куда хочется возвращаться.",
      quoteTitle: "Манифест бариста",
      quoteText: "«Кофе — это не просто напиток, дающий бодрость. Это момент замедления, искусство пропорций и мост между людьми.»",
      ctaTraining: "Обучение у Қазыбека",
    },
    trainingPage: {
      heroTag: "АКАДЕМИЯ БАРИСТА",
      heroHeadline: "Практическое наставничество от мастера",
      intro: "Курс для тех, кто хочет научиться варить осознанный кофе: для будущей работы в индустрии или для личного мастерства.",
      formatTitle: "Формат: индивидуальная практика",
      formatDesc: "Никаких скучных лекций в переполненных группах. Вы работаете тет-а-тет с Қазыбеком за профессиональной стойкой с первого дня.",
      modulesTitle: "Ключевые темы практики",
      modules: [
        {
          title: "1. Физика и химия эспрессо",
          desc: "Понимание помола, времени пролива, коэффициента экстракции и температуры. Калибровка эспрессо на коммерческом оборудовании.",
        },
        {
          title: "2. Работа с молоком и Латте-арт",
          desc: "Техника создания глянцевой шелковистой микропены без пузырей. Базовые и сложные рисунки: сердце, розетта, крылатые фигуры.",
        },
        {
          title: "3. Альтернативные методы заваривания",
          desc: "V60, Aeropress, фильтр-методы. Влияние минерализации воды, температуры и профиля пролива на раскрытие терруара.",
        },
        {
          title: "4. Сенсорный анализ (Каппинг)",
          desc: "Работа с колесом вкусов SCA, распознавание дескрипторов, дефектов зерна и кислотно-сладкого баланса.",
        },
      ],
      mentorTitle: "Ваш наставник — Қазыбек",
      mentorDesc: "Практикующий шеф-бариста и основатель ателье. Он делится не теоретическими схемами, а реальным опытом работы за барной стойкой.",
      inquiryTitle: "Запись на консультацию и подбор графика",
      inquiryNotice: "График формируется индивидуально под ваши цели. Чтобы узнать свободные даты и детали, напишите напрямую основателю.",
      whatsAppButton: "Написать Қазыбеку в WhatsApp",
      instaFallback: "Связаться через Instagram @barista_kazybek",
    },
  },

  kk: {
    common: {
      est: "2024 ЖЫЛЫ ҚАЛАНҒАН",
      brandName: "QAZBEK’S COFFEE",
      tagline: "Әр кеседегі өнер.",
      founderName: "Қазыбек",
      routeButton: "Бағытты көрсету",
      whatsAppInquiry: "WhatsApp-қа жазу",
      instagramFollow: "Кофейня Instagram-ы",
      openDaily: "Күн сайын 8:00 – 22:00 (демалыссыз)",
      contactFounder: "Негізін қалаушымен байланыс",
      readMore: "Тарихын оқу",
      backToHome: "Басты бетке",
      viewAllPhotos: "Барлық мұрағат фотоларын көру (22)",
      showLessPhotos: "Галереяны жинау",
      photoCount: "фото",
      close: "Жабу",
      next: "Келесі",
      prev: "Алдыңғы",
    },
    nav: {
      home: "Басты бет",
      story: "Тарихы",
      culture: "Кофе мәдениеті",
      gallery: "Галерея",
      training: "Оқыту",
      contacts: "Байланыс",
    },
    hero: {
      badge: "КОФЕ АТЕЛЬЕСІ · ҚАЗАҚСТАН",
      headlinePart1: "ӘР КЕСЕДЕГІ",
      headlinePart2: "ШЫНАЙЫ ӨНЕР.",
      supporting: "Әрбір ұсақ-түйекке мән берілетін кофе. Тыныштық, классикалық шеберлік пен жылы жүздесу мекені.",
      ctaRoute: "2GIS арқылы бағыт",
      ctaStory: "Шебер тарихы",
      craftNote: "Бас бариста әр кесені өз қолымен дайындайды",
      statusOpen: "Қазір ашық · 22:00-ге дейін",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "БАР ИЕСІ",
      headline: "Кофені өмірлік ісіне айналдырған шебер",
      subheadline: "2024 жылы Қазыбек өзінің тәуелсіз кофе ательесін ашып, күн сайын бариста ретінде қызмет етуде.",
      p1: "Конвейерлік желілер заманында Қазыбек ерекше жолды таңдады: барда өзі тұрып, сүттің жылуын қолымен сезіну, бүгінгі ылғалдылыққа сай тартылуын реттеу және әр қонақтың талғамын білу.",
      p2: "Мұнда жасанды қалыптар жоқ. Әрбір кесе — шебердің жеке жауапкершілігі мен таза дәмге ұмтылысы.",
      quote: "«Мен тек басқарушы емеспін — сіздің кофеңізді өз қолыммен әзірлеймін.»",
      cta: "Қазыбектің тарихымен танысу",
    },
    culture: {
      sectionNum: "02",
      sectionTag: "ФИЛОСОФИЯ ЖӘНЕ СУСЫНДАР",
      headline: "Ымырасыз классикалық кофе мәдениеті",
      subheadline: "Спешелти-дән, мұқият экстракция және кофейняның төл сусындары.",
      philosophyTitle: "Шеберлік стандарттары",
      philosophyText: "Біз Эфиопия, Гватемала және Бразилия (Cerrado Mineiro) микролоттарымен жұмыс істейміз. Кәсіби екі топты кофемашина ең нәзік гүлді және жемісті дәмдерді ашу үшін 1.10 бар қысым мен 121°C температурада бапталған.",
      drinksTitle: "Ательенің авторлық сусындары",
      drinksNote: "* Сусындар жаңа қуырылған спешелти-дәннен әзірленеді. Маусымдық микролоттарды баристадан сұраңыз.",
      drinks: [
        {
          name: "Авторлық Бамбл",
          category: "Салқын сусындар",
          notes: "Жаңа сығылған шырын мен қою қос эспрессоның мінсіз қабаттары",
          image: "/images/drinks/bumble-coffee.jpg",
        },
        {
          name: "Жібектей Капучино",
          category: "Сүтті классика",
          notes: "«Пырақ» бейнесіндегі нәзік латте-арты бар тәтті микрокөбік",
          image: "/images/hero/hero-latte-art.jpg",
        },
        {
          name: "V60 Сүзгі кофе",
          category: "Қолмен демдеу",
          notes: "Таза кесе: жасмин, бергамот және жеңіл цитрус қышқылдығы",
          image: "/images/drinks/v60-filter.jpg",
        },
        {
          name: "Премиум Эспрессо",
          category: "Таза экстракт",
          notes: "Қою құрылым, қара шоколад, орман жаңғағы мен карамель дәмі",
          image: "/images/drinks/espresso-machine.jpg",
        },
      ],
    },
    gallery: {
      sectionNum: "03",
      sectionTag: "АТЕЛЬЕ ЭКСПОЗИЦИЯСЫ",
      headline: "Кофейня сәттері",
      subheadline: "QAZBEK'S COFFEE өмірінен шынайы кадрлар: бар бөлшектері, қонақтар, өнер мен кітаптар.",
      exhibitionNote: "Барлық фотосуреттер Қазақстандағы кофейнямызда түсірілген.",
      filterAll: "Барлығы",
      filterDrinks: "Сусындар",
      filterCraft: "Шеберлік",
      filterSpace: "Кеңістік",
      filterCulture: "Мәдениет",
    },
    trainingTeaser: {
      sectionNum: "04",
      sectionTag: "ТӘЖІРИБЕ БӨЛІСУ",
      headline: "Жеке бариста шеберлік сабақтары",
      subheadline: "Бас бариста Қазыбекпен тікелей бірге жұмыс істеу арқылы үйрену.",
      p1: "Қазыбек мамандықты нөлден бастағысы келетіндерге немесе шеберлігін арттырғысы келетіндерге арнап жеке дара тәлімгерлік өткізеді.",
      highlights: [
        "Нағыз коммерциялық эспрессо машинасымен жұмыс",
        "Жібектей сүт көбігін дайындау мен латте-арт техникасы",
        "SCA дәм дөңгелегі бойынша сенсорлық сезімді дамыту",
        "Жеке ыңғайлы кесте және шебердің толық назары",
      ],
      cta: "Бағдарлама туралы толығырақ",
      whatsAppCta: "WhatsApp арқылы білу",
    },
    reviews: {
      sectionNum: "05",
      sectionTag: "ҚОНАҚТАР ПІКІРІ",
      headline: "Бізге келген жандардың лебізі",
      subheadline: "Біз әрбір қонақтың шынайы бағасын жоғары бағалаймыз.",
      notice: "Біз ойдан шығарылған пікірлерді жарияламаймыз. Қонақтарымыздың шынайы бағалары мен пікірлерін 2GIS қосымшасынан көре аласыз.",
      twoGisAction: "2GIS арқылы пікірлерді оқу",
    },
    contacts: {
      sectionNum: "06",
      sectionTag: "БІЗДІ ТАБУ",
      headline: "Өз кесеңізді алып кетуге келіңіз",
      subheadline: "Біз сізді күн сайын асыға күтеміз. Кофейня есігі жылы жарық пен жаңа тартылған кофе иісіне толы.",
      hoursLabel: "Жұмыс уақыты",
      hoursValue: "Күн сайын: 8:00 – 22:00 (демалыссыз)",
      phoneLabel: "Телефон / WhatsApp",
      instaLabel: "Instagram",
      mapLabel: "Навигация",
      mapNotice: "Дәл кофейняның есігіне дейін ыңғайлы жол табу үшін 2GIS бағытын пайдаланыңыз.",
      routeCta: "2GIS арқылы бағыт алу",
    },
    footer: {
      quote: "«Әр кеседегі өнер.»",
      rights: "Барлық құқықтар қорғалған.",
      craftDeclaration: "QAZBEK’S COFFEE · 2024 жылы бариста Қазыбек негізін қалаған тәуелсіз кофе ательесі.",
      privacyNotice: "Сайт сіздің құпиялылығыңызды сақтайды: біз жарнамалық бақылаушыларды қолданбаймыз.",
    },
    storyPage: {
      heroTag: "НЕГІЗІН ҚАЛАУШЫ ТАРИХЫ",
      heroHeadline: "Қазыбек: кофеге деген сүйіспеншіліктен төл ательеге дейін",
      p1: "QAZBEK’S COFFEE желілік бизнес жоспарынан емес, бариста кәсібіне деген терең құрметтен басталды. Жоба негізін қалаушы Қазыбек жылдар бойы кофенің құпиясын, дұрыс экстракцияны және адамдармен шынайы қарым-қатынасты зерттеді.",
      p2: "2024 жылы оның арманы жүзеге асты: Қазақстанда сөрелерінде спешелти-кофе, Давид мүсіні, Орхан Памук пен Ремарк кітаптары бар, ал кофемашина артында әрдайым өзі тұратын жайлы кеңістік бой көтерді.",
      p3: "Қазыбек үшін кофейня — үйдің жалғасы. Мұнда сіздің қандай кофе ұнататыныңызды біледі, жұмыс істеп отырған қонақтың тыныштығын құрметтейді.",
      principle1Title: "Әр граммдағы адалдық",
      principle1Desc: "Біз дәннен үнемдемейміз және кемшілікті сироппен жасырмаймыз. Негізі — жоғары сапалы дән мен таза дәм.",
      principle2Title: "Өз қолымен әзірлеу",
      principle2Desc: "Қазыбек кофейняны кабинеттен басқармайды. Ол қонақтарды өзі қарсы алып, әр кесеге өзі жауап береді.",
      principle3Title: "Мәдениет пен орта",
      principle3Desc: "Ана тіліміздегі және әлемдік әдебиеттер, қабырғадағы дәм дөңгелегі, жылы ағаш пен жұмсақ жарық қайта оралғың келетін ерекше орта жасайды.",
      quoteTitle: "Бариста мәлімдемесі",
      quoteText: "«Кофе — бұл жай ғана қуат беретін сусын емес. Бұл тынығу сәті, дәлдік өнері және адамдар арасындағы рухани байланыс.»",
      ctaTraining: "Қазыбектен оқу",
    },
    trainingPage: {
      heroTag: "БАРИСТА АКАДЕМИЯСЫ",
      heroHeadline: "Шеберден тікелей тәжірибелік тәлімгерлік",
      intro: "Кофені терең түсініп, сапалы әзірлеуді үйренгісі келетіндерге арналған курс.",
      formatTitle: "Форматы: жеке дара тәжірибе",
      formatDesc: "Толып жатқан топтардағы лекциялар жоқ. Алғашқы күннен бастап кәсіби барда Қазыбекпен жеке жұмыс істейсіз.",
      modulesTitle: "Тәжірибенің негізгі бағыттары",
      modules: [
        {
          title: "1. Эспрессоның физикасы мен химиясы",
          desc: "Тартылу мөлшері, экстракция уақыты мен температурасы. Кәсіби құрал-жабдықты баптау.",
        },
        {
          title: "2. Сүтпен жұмыс және Латте-арт",
          desc: "Көпіршіксіз жылтыр микрокөбік дайындау құпиясы. Негізгі және күрделі суреттер.",
        },
        {
          title: "3. Баламалы демдеу әдістері",
          desc: "V60, Aeropress, сүзгі әдістері. Судың минералдануы мен құю профилінің маңызы.",
        },
        {
          title: "4. Сенсорлық талдау (Каппинг)",
          desc: "SCA дәм дөңгелегімен жұмыс, дәм дескрипторлары мен балансын ажырату.",
        },
      ],
      mentorTitle: "Сіздің тәлімгеріңіз — Қазыбек",
      mentorDesc: "Тәжірибелі шеф-бариста және ателье иесі. Ол құрғақ теориямен емес, шынайы жұмыс тәжірибесімен бөліседі.",
      inquiryTitle: "Кеңес алуға жазылу",
      inquiryNotice: "Кесте сіздің мақсатыңызға сәйкес жеке құрылады. Бос күндерді білу үшін негізін қалаушыға жазыңыз.",
      whatsAppButton: "Қазыбекке WhatsApp арқылы жазу",
      instaFallback: "Instagram арқылы: @barista_kazybek",
    },
  },

  en: {
    common: {
      est: "ESTABLISHED IN 2024",
      brandName: "QAZBEK’S COFFEE",
      tagline: "Art in every cup.",
      founderName: "Qazybek",
      routeButton: "Get Directions",
      whatsAppInquiry: "Message on WhatsApp",
      instagramFollow: "Coffee Shop Instagram",
      openDaily: "Daily 8:00 – 22:00 (7 days a week)",
      contactFounder: "Contact Founder",
      readMore: "Read Story",
      backToHome: "Back to Home",
      viewAllPhotos: "View Archive Photos (22)",
      showLessPhotos: "Collapse Gallery",
      photoCount: "photos",
      close: "Close",
      next: "Next",
      prev: "Previous",
    },
    nav: {
      home: "Home",
      story: "Story",
      culture: "Coffee Culture",
      gallery: "Gallery",
      training: "Training",
      contacts: "Contacts",
    },
    hero: {
      badge: "COFFEE ATELIER · KAZAKHSTAN",
      headlinePart1: "ART IN",
      headlinePart2: "EVERY CUP.",
      supporting: "Coffee where every single detail matters. A tranquil sanctuary of classical craft, warmth and genuine dialogue.",
      ctaRoute: "Directions in 2GIS",
      ctaStory: "The Founder's Path",
      craftNote: "The head barista personally prepares each cup",
      statusOpen: "Open now · until 22:00",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "THE CRAFTSMAN BEHIND THE BAR",
      headline: "A barista who made coffee his life's devotion",
      subheadline: "In 2024, Qazybek opened an independent coffee atelier where he personally crafts coffee every single day.",
      p1: "In an era of automated conveyor coffee chains, Qazybek chose a rarer path: standing behind the bar, feeling the milk temperature with his own hands, tuning the grind to today’s humidity, and knowing the taste of every guest.",
      p2: "There are no impersonal protocols here. Every cup carries the craftsman's personal integrity, genuine conversation, and dedication to pure flavor.",
      quote: "“I do not just manage a coffee shop — I craft your coffee with my own hands.”",
      cta: "Discover Qazybek's Story",
    },
    culture: {
      sectionNum: "02",
      sectionTag: "PHILOSOPHY & DRINKS",
      headline: "Uncompromising classical coffee culture",
      subheadline: "Specialty beans, gentle extraction and authentic drinks from our verified menu.",
      philosophyTitle: "Atelier Standards",
      philosophyText: "We source specialty micro-lots from Ethiopia, Guatemala and Brazil (Cerrado Mineiro). Our dual-group commercial espresso machine is calibrated to 1.10 bar and 121°C to unlock delicate floral and fruit descriptors.",
      drinksTitle: "Curated Atelier Creations",
      drinksNote: "* All drinks are brewed from freshly roasted specialty beans. Ask the barista about seasonal micro-lots.",
      drinks: [
        {
          name: "Signature Bumble",
          category: "Chilled Drinks",
          notes: "Layered balance of freshly squeezed orange juice and dense double espresso",
          image: "/images/drinks/bumble-coffee.jpg",
        },
        {
          name: "Silk Pegasus Cappuccino",
          category: "Milk Classics",
          notes: "Naturally sweet microfoam adorned with intricate winged Pegasus latte art",
          image: "/images/hero/hero-latte-art.jpg",
        },
        {
          name: "V60 Filter Pour-Over",
          category: "Manual Brewing",
          notes: "Clean cup with delicate jasmine florals, bergamot and crisp citrus acidity",
          image: "/images/drinks/v60-filter.jpg",
        },
        {
          name: "Premium Espresso",
          category: "Pure Extraction",
          notes: "Rich creamy body with notes of dark cacao, toasted hazelnut and sweet caramel finish",
          image: "/images/drinks/espresso-machine.jpg",
        },
      ],
    },
    gallery: {
      sectionNum: "03",
      sectionTag: "ATELIER EXHIBITION",
      headline: "Moments of the atelier",
      subheadline: "Authentic photographs from the life of our coffee house: bar nuances, guests, books and art.",
      exhibitionNote: "All photographs captured in the real QAZBEK’S COFFEE space in Kazakhstan.",
      filterAll: "All Frames",
      filterDrinks: "Drinks",
      filterCraft: "Craft",
      filterSpace: "Space",
      filterCulture: "Culture",
    },
    trainingTeaser: {
      sectionNum: "04",
      sectionTag: "SHARING THE CRAFT",
      headline: "1-on-1 Barista Mentorship",
      subheadline: "Hands-on barista apprenticeship directly alongside head barista Qazybek.",
      p1: "Qazybek personally teaches aspiring baristas and passionate coffee lovers who want to master the craft from scratch or refine their technical mastery.",
      highlights: [
        "Hands-on training on a commercial espresso machine",
        "Mastering silky microfoam texture and complex latte art",
        "Sensory development using the official SCA Flavor Wheel",
        "Customized schedule with 100% focused attention",
      ],
      cta: "Explore Apprenticeship Program",
      whatsAppCta: "Inquire via WhatsApp",
    },
    reviews: {
      sectionNum: "05",
      sectionTag: "GUEST VOICES",
      headline: "Impressions of our visitors",
      subheadline: "We genuinely value honest feedback from every single guest.",
      notice: "We strictly never publish fabricated reviews or ratings. You can explore genuine ratings and authentic reviews from real guests on the 2GIS map service.",
      twoGisAction: "Read verified reviews on 2GIS",
    },
    contacts: {
      sectionNum: "06",
      sectionTag: "VISIT US",
      headline: "Come join us for your finest cup",
      subheadline: "We welcome you every day. Step inside to the warm aroma of fresh roast and peaceful ambience.",
      hoursLabel: "Opening Hours",
      hoursValue: "Daily: 8:00 – 22:00 (No days off)",
      phoneLabel: "Phone / WhatsApp",
      instaLabel: "Instagram",
      mapLabel: "Navigation",
      mapNotice: "Use 2GIS to generate optimal walking or driving navigation right to our door.",
      routeCta: "Open Route in 2GIS",
    },
    footer: {
      quote: "“Art in every cup.”",
      rights: "All rights reserved.",
      craftDeclaration: "QAZBEK’S COFFEE · Independent coffee atelier founded by barista Qazybek in 2024.",
      privacyNotice: "We respect your privacy: no third-party tracking scripts or advertising cookies.",
    },
    storyPage: {
      heroTag: "FOUNDER'S STORY",
      heroHeadline: "Qazybek: A lifelong passion turned into an independent atelier",
      p1: "QAZBEK’S COFFEE was not born from a franchise expansion spreadsheet, but from genuine reverence for the barista craft. The founder, Qazybek, spent years mastering bean agronomy, water chemistry, extraction dynamics and the human art of hospitality.",
      p2: "In 2024, his vision materialized: an intimate, luminous atelier in Kazakhstan where rare specialty micro-lots share shelves with a classical bust of David, books by Orhan Pamuk and Remarque, and where the founder himself stands behind the espresso machine.",
      p3: "For Qazybek, the coffee shop is an extension of home. Here, your preferences are remembered, your quiet moments of work are respected, and genuine dialogue is celebrated.",
      principle1Title: "Integrity in Every Gram",
      principle1Desc: "We never cut corners on green bean quality and never conceal flaws with syrups. Clean, traceable coffee is our foundation.",
      principle2Title: "Personal Dedication",
      principle2Desc: "Qazybek does not run operations from an office. He greets guests daily and personally takes responsibility for every single extraction.",
      principle3Title: "Culture & Sanctuary",
      principle3Desc: "Literature in Kazakh and world languages, the SCA flavor wheel, warm wood, and gentle lighting create a peaceful space to linger.",
      quoteTitle: "Craftsman Manifesto",
      quoteText: "“Coffee is never just caffeine. It is a moment of stillness, an art of micro-proportions, and an authentic bridge between human beings.”",
      ctaTraining: "Apprenticeship with Qazybek",
    },
    trainingPage: {
      heroTag: "BARISTA ACADEMY",
      heroHeadline: "Hands-on 1-on-1 Mentorship from Head Barista",
      intro: "An immersive apprenticeship designed for those who seek to understand coffee with depth and precision.",
      formatTitle: "Format: Dedicated 1-on-1 Practice",
      formatDesc: "No crowded lecture rooms. From day one, you stand side-by-side with Qazybek behind the commercial bar.",
      modulesTitle: "Key Practical Modules",
      modules: [
        {
          title: "1. Physics & Chemistry of Espresso",
          desc: "Mastering grind particle distribution, contact time, brew ratio, and thermal stability on commercial machinery.",
        },
        {
          title: "2. Milk Science & Latte Art",
          desc: "Developing gloss-like microfoam without large air pockets. Free pour techniques from basic hearts to intricate winged figures.",
        },
        {
          title: "3. Manual Filter Pour-Over",
          desc: "V60, Aeropress and batch immersion. Understanding water mineral composition, temperature curves and agitation.",
        },
        {
          title: "4. Sensory Evaluation (Cupping)",
          desc: "Navigating the SCA Flavor Wheel, distinguishing origin notes, acidity structures and recognizing extraction defects.",
        },
      ],
      mentorTitle: "Your Mentor — Qazybek",
      mentorDesc: "Practicing head barista and atelier owner. He shares hard-won practical wisdom honed through thousands of real customer orders.",
      inquiryTitle: "Reserve a Consultation & Custom Schedule",
      inquiryNotice: "Schedules are arranged individually around your goals. Contact the founder directly to discuss open dates.",
      whatsAppButton: "Message Qazybek on WhatsApp",
      instaFallback: "Contact via Instagram @barista_kazybek",
    },
  },

  tr: {
    common: {
      est: "2024 YILINDA KURULDU",
      brandName: "QAZBEK’S COFFEE",
      tagline: "Her fincanda sanat.",
      founderName: "Qazybek",
      routeButton: "Yol Tarifi Al",
      whatsAppInquiry: "WhatsApp'tan Yazın",
      instagramFollow: "Kahve Evi Instagram",
      openDaily: "Her gün 8:00 – 22:00 (Haftanın 7 günü)",
      contactFounder: "Kurucu ile İletişim",
      readMore: "Hikayeyi Oku",
      backToHome: "Ana Sayfaya Dön",
      viewAllPhotos: "Tüm Arşiv Fotoğrafları (22)",
      showLessPhotos: "Galeriyi Daralt",
      photoCount: "fotoğraf",
      close: "Kapat",
      next: "İleri",
      prev: "Geri",
    },
    nav: {
      home: "Ana Sayfa",
      story: "Hikaye",
      culture: "Kahve Kültürü",
      gallery: "Galeri",
      training: "Eğitim",
      contacts: "İletişim",
    },
    hero: {
      badge: "KAHVE ATÖLYESİ · KAZAKİSTAN",
      headlinePart1: "HER FİNCANDA",
      headlinePart2: "BİR SANAT.",
      supporting: "Her bir detayın titizlikle işlendiği kahve. Dinginlik, klasik zanaat ve sıcak sohbetlerin buluşma noktası.",
      ctaRoute: "2GIS ile Yol Tarifi",
      ctaStory: "Kurucunun Hikayesi",
      craftNote: "Baş barista her fincanı bizzat hazırlar",
      statusOpen: "Şu an açık · 22:00'ye kadar",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "BARIN BAŞINDAKİ USTA",
      headline: "Kahveyi bir tutkuya dönüştüren barista",
      subheadline: "2024 yılında Qazybek, her gün bizzat kahve hazırladığı bağımsız atölyesini kurdu.",
      p1: "Büyük zincirlerin otomatikleştiği bir çağda Qazybek daha samimi bir yol seçti: barın başında durmak, sütün sıcaklığını elleriyle hissetmek, öğütmeyi hava durumuna göre ayarlamak ve her misafirinin damak zevkini tanımak.",
      p2: "Burada yapay kalıplar yoktur. Her fincan, ustanın kişisel sorumluluğu ve saf lezzet arayışıdır.",
      quote: "“Ben sadece bir mekan yönetmiyorum; kahvenizi kendi ellerimle hazırlıyorum.”",
      cta: "Qazybek'in Hikayesini Keşfet",
    },
    culture: {
      sectionNum: "02",
      sectionTag: "FELSEFE VE İÇECEKLER",
      headline: "Ödünsüz klasik kahve kültürü",
      subheadline: "Nitelikli çekirdekler, hassas ekstraksiyon ve menümüzün imza lezzetleri.",
      philosophyTitle: "Atölye Standartları",
      philosophyText: "Etiyopya, Guatemala ve Brezilya (Cerrado Mineiro) mikro-lot çekirdekleri kullanıyoruz. İki gruplu profesyonel espresso makinemiz, en narin çiçeksi ve meyvemsi notaları açığa çıkarmak için 1.10 bar ve 121°C'ye kalibre edilmiştir.",
      drinksTitle: "Özel Atölye İçecekleri",
      drinksNote: "* İçecekler taze kavrulmuş nitelikli çekirdeklerle demlenir. Mevsimlik mikro-lotları baristamıza sorabilirsiniz.",
      drinks: [
        {
          name: "İmza Bumble Kahve",
          category: "Soğuk İçecekler",
          notes: "Taze sıkılmış portakal suyu ve yoğun çift espresso dengesi",
          image: "/images/drinks/bumble-coffee.jpg",
        },
        {
          name: "İpeksi Pegasus Kapuçino",
          category: "Sütlü Klasikler",
          notes: "Doğal tatlılıkta mikro köpük ve kanatlı Pegasus latte sanatı",
          image: "/images/hero/hero-latte-art.jpg",
        },
        {
          name: "V60 Filtre Demleme",
          category: "Manuel Demleme",
          notes: "Yasemin, bergamot ve ferah narenciye asiditesine sahip berrak fincan",
          image: "/images/drinks/v60-filter.jpg",
        },
        {
          name: "Premium Espresso",
          category: "Saf Ekstrakt",
          notes: "Koyu kakao, kavrulmuş fındık ve karamel bitişli gövdeli lezzet",
          image: "/images/drinks/espresso-machine.jpg",
        },
      ],
    },
    gallery: {
      sectionNum: "03",
      sectionTag: "ATÖLYE SERGİSİ",
      headline: "Objektiften Atölye Anları",
      subheadline: "QAZBEK'S COFFEE hayatından gerçek kareler: bar detayları, misafirler, kitaplar ve sanat.",
      exhibitionNote: "Tüm fotoğraflar Kazakistan'daki gerçek kahve evimizde çekilmiştir.",
      filterAll: "Tümü",
      filterDrinks: "İçecekler",
      filterCraft: "Zanaat",
      filterSpace: "Mekan",
      filterCulture: "Kültür",
    },
    trainingTeaser: {
      sectionNum: "04",
      sectionTag: "USTALIK AKTARIMI",
      headline: "Birebir Barista Mentorluğu",
      subheadline: "Baş barista Qazybek ile bar arkasında doğrudan uygulamalı eğitim.",
      p1: "Qazybek, mesleğe sıfırdan başlamak veya teknik uzmanlığını geliştirmek isteyenlere birebir rehberlik ediyor.",
      highlights: [
        "Ticari espresso makinesinde birebir pratik",
        "İpeksi mikro köpük ve ileri düzey latte sanatı teknikleri",
        "SCA Lezzet Çarkı eşliğinde duyusal tat geliştirme",
        "Kişiye özel esnek takvim ve ustanın tam odaklanması",
      ],
      cta: "Eğitim Programını İncele",
      whatsAppCta: "WhatsApp ile Bilgi Al",
    },
    reviews: {
      sectionNum: "05",
      sectionTag: "MİSAFİR GÖRÜŞLERİ",
      headline: "Bizi ziyaret edenlerin düşünceleri",
      subheadline: "Her bir misafirimizin samimi geri bildirimine değer veriyoruz.",
      notice: "Asla kurgusal yorumlar yayınlamıyoruz. Misafirlerimizin gerçek deneyimlerini bağımsız 2GIS harita servisinde bulabilirsiniz.",
      twoGisAction: "2GIS üzerindeki gerçek yorumları oku",
    },
    contacts: {
      sectionNum: "06",
      sectionTag: "BİZE ULAŞIN",
      headline: "Sizi özel bir fincan kahveye bekliyoruz",
      subheadline: "Haftanın her günü kapımız açık. Taze öğütülmüş kahve kokusu ve sıcak ışıklarımızla sizleri karşılıyoruz.",
      hoursLabel: "Çalışma Saatleri",
      hoursValue: "Her gün: 8:00 – 22:00 (Kesintisiz)",
      phoneLabel: "Telefon / WhatsApp",
      instaLabel: "Instagram",
      mapLabel: "Navigasyon",
      mapNotice: "Kapımıza kadar en uygun yürüyüş veya sürüş rotası için 2GIS uygulamasını kullanın.",
      routeCta: "2GIS ile Yol Tarifi Al",
    },
    footer: {
      quote: "“Her fincanda sanat.”",
      rights: "Tüm hakları saklıdır.",
      craftDeclaration: "QAZBEK’S COFFEE · Barista Qazybek tarafından 2024 yılında kurulan bağımsız kahve atölyesi.",
      privacyNotice: "Gizliliğinize saygı duyuyoruz: üçüncü taraf takipçiler veya reklam çerezleri içermez.",
    },
    storyPage: {
      heroTag: "KURUCUNUN HİKAYESİ",
      heroHeadline: "Qazybek: Kahve tutkusundan bağımsız bir atölyeye",
      p1: "QAZBEK’S COFFEE bir zincir büyüme planından değil, barista zanaatına duyulan derin saygıdan doğdu. Kurucu Qazybek, yıllarını kahve çekirdeğinin biyolojisini, su kimyasını ve ekstraksiyon dengesini incelemeye adadı.",
      p2: "2024 yılında hayali gerçeğe dönüştü: Kazakistan'da özel mikro-lot çekirdeklerin, Davut büstünün, Orhan Pamuk ve Remarque kitaplarının yer aldığı ve kahve makinesinin arkasında her zaman kendisinin durduğu sıcacık bir mekan açıldı.",
      p3: "Qazybek için kahve evi, evin bir uzantısıdır. Burada hangi kahveyi sevdiğiniz hatırlanır, dizüstü bilgisayarıyla çalışan misafirin sessizliğine saygı gösterilir.",
      principle1Title: "Her Gramda Dürüstlük",
      principle1Desc: "Çekirdek kalitesinden ödün vermiyoruz, kusurları şuruplarla gizlemiyoruz. Temelimiz yüksek kaliteli nitelikli kahvedir.",
      principle2Title: "Bizzat Barın Başında",
      principle2Desc: "Qazybek mekanı bir ofisten yönetmez. Misafirleri bizzat karşılar ve her bir ekstraksiyonun sorumluluğunu alır.",
      principle3Title: "Kültür ve Dinginlik",
      principle3Desc: "Farklı dillerdeki kitaplar, duvardaki lezzet çarkı ve ahşabın sıcaklığı tekrar gelmek isteyeceğiniz bir atmosfer yaratır.",
      quoteTitle: "Barista Manifestosu",
      quoteText: "“Kahve sadece bir içecek değildir. Bir dinginlik anı, mikro oranların sanatı ve insanlar arasında samimi bir köprüdür.”",
      ctaTraining: "Qazybek ile Eğitim",
    },
    trainingPage: {
      heroTag: "BARİSTA AKADEMİSİ",
      heroHeadline: "Ustasından Birebir Uygulamalı Mentorluk",
      intro: "Kahveyi bilinçli, derinlemesine ve tutkuyla hazırlamayı öğrenmek isteyenler için özel program.",
      formatTitle: "Format: Birebir Pratik",
      formatDesc: "Kalabalık sınıflar yok. İlk günden itibaren profesyonel barın arkasında Qazybek ile birebir çalışırsınız.",
      modulesTitle: "Pratik Eğitim Başlıkları",
      modules: [
        {
          title: "1. Espresso Fiziği ve Kimyası",
          desc: "Öğütme derecesi, akış süresi ve sıcaklık dengesi. Profesyonel ticari ekipman kalibrasyonu.",
        },
        {
          title: "2. Süt Bilimi ve Latte Sanatı",
          desc: "Kabarcıksız ipeksi mikro köpük oluşturma sırları. Temel ve ileri düzey desenler.",
        },
        {
          title: "3. Alternatif Demleme Yöntemleri",
          desc: "V60, Aeropress ve filtre yöntemleri. Su mineralizasyonu ve döküş profilinin etkisi.",
        },
        {
          title: "4. Duyusal Analiz (Cupping)",
          desc: "SCA lezzet çarkını kullanarak tat profillerini, gövde ve asidite dengesini ayırt etme.",
        },
      ],
      mentorTitle: "Eğitmeniniz — Qazybek",
      mentorDesc: "Aktif baş barista ve atölye kurucusu. Teorik ezberler yerine sahada edinilmiş binlerce fincanlık gerçek tecrübeyi aktarır.",
      inquiryTitle: "Danışmanlık ve Özel Takvim Talebi",
      inquiryNotice: "Eğitim takvimi hedeflerinize göre esnek olarak planlanır. Boş kontenjanlar için kurucuya doğrudan yazın.",
      whatsAppButton: "Qazybek'e WhatsApp'tan Yazın",
      instaFallback: "Instagram: @barista_kazybek",
    },
  },
};
