export type Locale = "ru" | "kk" | "en" | "tr";

export interface Translations {
  common: {
    est: string;
    brandName: string;
    brandSubtitle: string;
    tagline: string;
    founderName: string;
    founderRole: string;
    routeButton: string;
    whatsAppInquiry: string;
    instagramFollow: string;
    openDaily: string;
    dailyShort: string;
    contactFounder: string;
    readMore: string;
    backToHome: string;
    viewAllPhotos: string;
    showLessPhotos: string;
    photoCount: string;
    close: string;
    next: string;
    prev: string;
    promoCta: string;
  };
  nav: {
    home: string;
    story: string;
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
    ctaGoogleMaps: string;
    ctaStory: string;
    craftNote: string;
    statusOpen: string;
    hoursTag: string;
  };
  founderTeaser: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    p1: string;
    p2: string;
    quoteLabel: string;
    quote: string;
    values: string[];
    cta: string;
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
    photoTag: string;
    photoCaption: string;
    formatBadgeTitle: string;
    formatBadgeSub: string;
    cta: string;
    whatsAppCta: string;
  };
  reviews: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    verifiedTag: string;
    notice: string;
    twoGisAction: string;
    googleMapsAction: string;
  };
  contacts: {
    sectionNum: string;
    sectionTag: string;
    headline: string;
    subheadline: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    whatsAppChat: string;
    instaLabel: string;
    mapBadge: string;
    mapNotice: string;
    routeCta: string;
    openTwoGis: string;
    openGoogleMaps: string;
  };
  footer: {
    quote: string;
    navTitle: string;
    connectTitle: string;
    personalBlog: string;
    backToTop: string;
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
    principlesTag: string;
    principlesHeading: string;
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
    formatBadge: string;
    formatTitle: string;
    formatDesc: string;
    modulesTag: string;
    modulesTitle: string;
    modules: Array<{
      title: string;
      desc: string;
    }>;
    photoLabels: [string, string, string];
    inquiryTag: string;
    inquiryTitle: string;
    inquiryNotice: string;
    whatsAppButton: string;
    instaFallback: string;
  };
}

export const translations: Record<Locale, Translations> = {
  ru: {
    common: {
      est: "С 2024 ГОДА",
      brandName: "QAZBEK’S COFFEE",
      brandSubtitle: "Кофейня · с 2024",
      tagline: "Искусство в каждой чашке.",
      founderName: "Қазыбек",
      founderRole: "Основатель и шеф-бариста",
      routeButton: "Построить маршрут",
      whatsAppInquiry: "Написать в WhatsApp",
      instagramFollow: "Instagram кофейни",
      openDaily: "Каждый день с 8:00 до 22:00",
      dailyShort: "Без выходных",
      contactFounder: "Написать Қазыбеку",
      readMore: "Читать историю",
      backToHome: "На главную",
      viewAllPhotos: "Показать все фото",
      showLessPhotos: "Свернуть галерею",
      photoCount: "фото",
      close: "Закрыть",
      next: "Дальше",
      prev: "Назад",
      promoCta: "Акция 5+1",
    },
    nav: {
      home: "Главная",
      story: "История",
      gallery: "Галерея",
      training: "Обучение",
      contacts: "Контакты",
    },
    hero: {
      badge: "КОФЕЙНЯ В КАЗАХСТАНЕ",
      headlinePart1: "ИСКУССТВО",
      headlinePart2: "В КАЖДОЙ ЧАШКЕ.",
      supporting:
        "Сюда заходят не на бегу — сюда заходят выдохнуть. За тёплым капучино с утра, тихой паузой с книгой днём и живым разговором у барной стойки вечером.",
      ctaRoute: "Маршрут в 2GIS",
      ctaGoogleMaps: "Google Maps",
      ctaStory: "История Қазыбека",
      craftNote: "Қазыбек сам стоит за кофемашиной и варит ваш кофе",
      statusOpen: "Открыто сейчас · до 22:00",
      hoursTag: "Ждём вас каждый день",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "КТО ВАРИТ ВАШ КОФЕ",
      headline: "За стойкой — сам основатель",
      subheadline:
        "В 2024 году Қазыбек открыл свою кофейню, чтобы не управлять ею со стороны, а каждый день готовить кофе для гостей лично.",
      p1: "Он сам встречает утро у кофемолки: пробует первый эспрессо, подстраивает помол под погоду и запоминает, кто из гостей любит погорячее, а кто — чистый фильтр без сахара.",
      p2: "Здесь нет спешки и шаблонов. Только свежее зерно, внимательные руки и чашка, которую хочется допить до последнего глотка.",
      quoteLabel: "Слова Қазыбека",
      quote:
        "«Я не сижу в кабинете — я стою за стойкой и сам отвечаю за вкус каждой чашки, которую вы держите в руках.»",
      values: [
        "Лично за барной стойкой с открытия до закрытия",
        "Свежеобжаренное спешелти-зерно с чистым вкусом",
        "Тёплое живое общение и обучение бариста с нуля",
      ],
      cta: "Прочитать историю целиком",
    },
    gallery: {
      sectionNum: "02",
      sectionTag: "ЖИВЫЕ МОМЕНТЫ",
      headline: "Атмосфера кофейни без фильтров",
      subheadline:
        "Настоящие кадры из нашего зала: утренний свет, пар над чашкой, книги на полках и работа за баром.",
      exhibitionNote: "Все фото сняты в QAZBEK’S COFFEE в Казахстане.",
      filterAll: "Все фото",
      filterDrinks: "Напитки",
      filterCraft: "Работа за баром",
      filterSpace: "Интерьер",
      filterCulture: "Детали",
    },
    trainingTeaser: {
      sectionNum: "03",
      sectionTag: "ОБУЧЕНИЕ БАРИСТА",
      headline: "Научу варить кофе по-настоящему",
      subheadline:
        "Индивидуальная практика один на один с Қазыбеком прямо за рабочей стойкой.",
      p1: "Без переполненных групп и скучных презентаций. Вы сразу встаёте к профессиональной кофемашине, пробуете, ошибаетесь, настраиваете вкус и уходите с реальным навыком в руках.",
      highlights: [
        "Настройка помола и уверенная работа на профессиональной кофемашине",
        "Взбивание гладкого молока и постановка руки для латте-арта",
        "Разбор вкусов по колесу SCA: учимся чувствовать кислотность и сладость",
        "Гибкий график под вас и 100% внимания наставника",
      ],
      photoTag: "Живая практика за баром",
      photoCaption: "V60 · Настройка эспрессо · Сенсорика SCA",
      formatBadgeTitle: "Формат один на один",
      formatBadgeSub: "Только вы, наставник и живая практика",
      cta: "Смотреть программу",
      whatsAppCta: "Спросить в WhatsApp",
    },
    reviews: {
      sectionNum: "04",
      sectionTag: "ОТЗЫВЫ ГОСТЕЙ",
      headline: "Что говорят те, кто уже заходил",
      subheadline:
        "Лучшая рекомендация — люди, которые возвращаются за своей утренней чашкой снова и снова.",
      verifiedTag: "Честные оценки гостей",
      notice:
        "Мы не придумываем красивые отзывы для сайта. Настоящие оценки и впечатления наших гостей всегда открыты в 2GIS и Google Maps.",
      twoGisAction: "Отзывы в 2GIS",
      googleMapsAction: "Отзывы в Google Maps",
    },
    contacts: {
      sectionNum: "05",
      sectionTag: "ЗАХОДИТЕ В ГОСТИ",
      headline: "Ждём вас на чашку кофе",
      subheadline:
        "Работаем без выходных — заглядывайте утром по дороге на работу или вечером, когда хочется переключиться.",
      hoursLabel: "Когда мы открыты",
      hoursValue: "Каждый день с 8:00 до 22:00",
      phoneLabel: "Телефон и WhatsApp",
      whatsAppChat: "Написать в WhatsApp",
      instaLabel: "Наш Instagram",
      mapBadge: "Мы в 2GIS и Google Maps",
      mapNotice:
        "Выберите удобную карту — 2GIS или Google Maps сразу построит маршрут пешком или на машине прямо до нашей двери.",
      routeCta: "Построить маршрут в 2GIS",
      openTwoGis: "Открыть в 2GIS",
      openGoogleMaps: "Открыть в Google Maps",
    },
    footer: {
      quote: "«Искусство в каждой чашке.»",
      navTitle: "Разделы",
      connectTitle: "Связь и адрес",
      personalBlog: "Личная страница",
      backToTop: "Наверх",
      rights: "Все права защищены.",
      craftDeclaration:
        "QAZBEK’S COFFEE — независимая кофейня, открытая бариста Қазыбеком в 2024 году.",
      privacyNotice: "Без лишних трекеров и навязчивой рекламы.",
    },
    storyPage: {
      heroTag: "ИСТОРИЯ ҚАЗЫБЕКА",
      heroHeadline: "Как любовь к хорошему кофе превратилась в своё место",
      p1: "QAZBEK’S COFFEE начался не с громкого бизнес-плана, а с простого желания варить честный кофе. Годами Қазыбек разбирался в зерне, воде, обжарке и понимал главное: хороший кофе — это про людей.",
      p2: "В 2024 году появилась собственная кофейня. На полках здесь стоят редкие лоты зерна, бюст Давида и любимые книги — Орхан Памук, Ремарк и казахская классика. А за кофемашиной каждый день стоит сам Қазыбек.",
      p3: "Сюда легко прийти одному с ноутбуком, заскочить на пять минут поболтать или остаться на целый час. Мы помним вкусы постоянных гостей и всегда рады новым знакомствам.",
      principlesTag: "НА ЧЁМ ВСЁ ДЕРЖИТСЯ",
      principlesHeading: "Три правила QAZBEK’S COFFEE",
      principle1Title: "Честное зерно",
      principle1Desc:
        "Мы не прячем слабый кофе за горой сиропа. Берём свежее зерно и раскрываем его природную сладость и аромат.",
      principle2Title: "Сам за стойкой",
      principle2Desc:
        "Қазыбек не управляет кофейней издалека — он каждый день здоровается с гостями и лично держит планку вкуса.",
      principle3Title: "Тёплая атмосфера",
      principle3Desc:
        "Книги, мягкий свет, уютные детали и спокойный ритм — место, где хочется чуть замедлиться и выдохнуть.",
      quoteTitle: "Главное правило",
      quoteText:
        "«Кофе — это не просто способ проснуться. Это короткая пауза для себя и повод для хорошего разговора.»",
      ctaTraining: "Узнать об обучении",
    },
    trainingPage: {
      heroTag: "ОБУЧЕНИЕ У ҚАЗЫБЕКА",
      heroHeadline: "Личное наставничество за барной стойкой",
      intro:
        "Для тех, кто хочет уверенно войти в профессию бариста или наконец научиться понимать кофе по-настоящему.",
      formatBadge: "100% ЖИВАЯ ПРАКТИКА",
      formatTitle: "Один на один, без лишней воды",
      formatDesc:
        "Никаких больших групп, где каждый ждёт очереди к кофемашине. С первого занятия вы работаете в паре с Қазыбеком прямо за рабочим баром.",
      modulesTag: "ПРОГРАММА",
      modulesTitle: "Чему вы научитесь на практике",
      modules: [
        {
          title: "1. Настройка эспрессо",
          desc: "Как подружиться с помолом, дозировкой и временем пролива, чтобы эспрессо всегда получался сладким и сбалансированным.",
        },
        {
          title: "2. Молоко и латте-арт",
          desc: "Как взбить глянцевую пену без крупных пузырей и уверенно рисовать сердце, тюльпан, розетту и авторские узоры.",
        },
        {
          title: "3. Фильтр и альтернатива",
          desc: "Заваривание в воронке V60 и других ручных методах: как вода, температура и пролив меняют вкус в чашке.",
        },
        {
          title: "4. Вкус и каппинг",
          desc: "Разбираем колесо вкусов SCA на практике: учимся отличать ягодную кислинку, ореховую сладость и ошибки заваривания.",
        },
      ],
      photoLabels: [
        "Работа на кофемашине",
        "Колесо вкусов SCA",
        "Ручное заваривание V60",
      ],
      inquiryTag: "ЗАПИСЬ НА ОБУЧЕНИЕ",
      inquiryTitle: "Подберём удобные дни и программу под вас",
      inquiryNotice:
        "Напишите Қазыбеку напрямую — обсудим ваш уровень, цели и выберем свободные даты для занятий.",
      whatsAppButton: "Написать в WhatsApp",
      instaFallback: "Написать в Instagram @barista_kazybek",
    },
  },

  kk: {
    common: {
      est: "2024 ЖЫЛДАН БЕРІ",
      brandName: "QAZBEK’S COFFEE",
      brandSubtitle: "Кофейня · 2024 жылдан",
      tagline: "Әр кеседегі өнер.",
      founderName: "Қазыбек",
      founderRole: "Негізін қалаушы және бас бариста",
      routeButton: "Бағытты ашу",
      whatsAppInquiry: "WhatsApp-қа жазу",
      instagramFollow: "Кофейня Instagram-ы",
      openDaily: "Күн сайын 8:00-ден 22:00-ге дейін",
      dailyShort: "Демалыссыз",
      contactFounder: "Қазыбекке жазу",
      readMore: "Тарихын оқу",
      backToHome: "Басты бетке",
      viewAllPhotos: "Барлық фотоны көру",
      showLessPhotos: "Галереяны жинау",
      photoCount: "фото",
      close: "Жабу",
      next: "Келесі",
      prev: "Алдыңғы",
      promoCta: "Акция 5+1",
    },
    nav: {
      home: "Басты бет",
      story: "Тарихы",
      gallery: "Галерея",
      training: "Оқыту",
      contacts: "Байланыс",
    },
    hero: {
      badge: "ҚАЗАҚСТАНДАҒЫ КОФЕЙНЯ",
      headlinePart1: "ӘР КЕСЕДЕГІ",
      headlinePart2: "ШЫНАЙЫ ӨНЕР.",
      supporting:
        "Бұл жерге жай ғана кофе ішіп кету үшін емес, тыныс алып, сәл дамылдау үшін келеді. Таңертең қою капучино, түсте кітаппен тыныш сәт, кешке бар басындағы жылы әңгіме.",
      ctaRoute: "2GIS арқылы бағыт",
      ctaGoogleMaps: "Google Maps",
      ctaStory: "Қазыбектің тарихы",
      craftNote: "Қазыбек кофемашина басында өзі тұрып, әр кесені қолмен дайындайды",
      statusOpen: "Қазір ашық · 22:00-ге дейін",
      hoursTag: "Күн сайын күтеміз",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "БАР БАСЫНДАҒЫ ШЕБЕР",
      headline: "Кофені өз қолымен дайындайтын иесі",
      subheadline:
        "2024 жылы Қазыбек өзінің шағын кофейнясын ашты. Ол мұны сырттан басқармайды — таңнан кешке дейін қонақтарға кофені өзі баптап береді.",
      p1: "Күні таңертең кофе тартқышты баптаудан басталады: алғашқы эспрессоның дәмін көріп, бүгінгі ауа райына сай тартылуын реттейді, тұрақты қонақтардың қандай кофе сүйетінін жатқа біледі.",
      p2: "Мұнда асығыстық та, жаттанды қалып та жоқ. Тек жаңа қуырылған дән, ұқыпты қол және соңғы жұтымына дейін дәмі естен кетпейтін кесе.",
      quoteLabel: "Қазыбектің сөзі",
      quote:
        "«Мен кеңседе отырмаймын — бар басында өзім тұрып, қолыңыздағы әр кесенің дәміне жеке жауап беремін.»",
      values: [
        "Таңнан кешке дейін бар үстелінде өзі қызмет етеді",
        "Дәмі таза, жаңа қуырылған спешелти дәндері",
        "Жылы жүздесу және бариста кәсібіне нөлден үйрету",
      ],
      cta: "Тарихты толық оқу",
    },
    gallery: {
      sectionNum: "02",
      sectionTag: "КОФЕЙНЯ СӘТТЕРІ",
      headline: "Кофейняның шынайы тынысы",
      subheadline:
        "Ешқандай жасанды түсірілімсіз: терезеден түскен таңғы нұр, кесе үстіндегі бу, сөредегі кітаптар және бардағы жұмыс.",
      exhibitionNote: "Барлық кадр Қазақстандағы QAZBEK’S COFFEE-де түсірілген.",
      filterAll: "Барлығы",
      filterDrinks: "Сусындар",
      filterCraft: "Бардағы сәт",
      filterSpace: "Ішкі көрініс",
      filterCulture: "Бөлшектер",
    },
    trainingTeaser: {
      sectionNum: "03",
      sectionTag: "БАРИСТА ОҚЫТУ",
      headline: "Кофені шын мәнінде сезініп үйреніңіз",
      subheadline:
        "Бас бариста Қазыбекпен бірге жұмыс барысында өтетін жеке тәжірибелік сабақтар.",
      p1: "Көп адам жиналған зеріктірер дәрістер жоқ. Бірінші күннен бастап кәсіби кофемашинаға тұрып, дәмді баптап, сүтті дұрыс көпіртіп, нақты дағдымен шығасыз.",
      highlights: [
        "Кәсіби кофемашинада тартылу мен эспрессо дәмін дәл баптау",
        "Жібектей сүт көбігін дайындау және латте-артқа қол қою",
        "SCA дәм дөңгелегі арқылы қышқылдық пен тәттілікті ажырату",
        "Сізге ыңғайлы кесте және тәлімгердің толық назары",
      ],
      photoTag: "Бар басындағы тәжірибе",
      photoCaption: "V60 · Эспрессо баптау · SCA сенсорикасы",
      formatBadgeTitle: "Жеке 1-ге 1 формат",
      formatBadgeSub: "Тек сіз, шебер және нақты практика",
      cta: "Бағдарламаны көру",
      whatsAppCta: "WhatsApp-та сұрау",
    },
    reviews: {
      sectionNum: "04",
      sectionTag: "ҚОНАҚТАР ПІКІРІ",
      headline: "Бізге келген жандар не дейді?",
      subheadline:
        "Ең үлкен баға — таңғы кофесі үшін бізге қайта-қайта оралатын қонақтарымыз.",
      verifiedTag: "Қонақтардың шынайы бағасы",
      notice:
        "Сайтқа ойдан шығарылған пікір жазбаймыз. Қонақтарымыздың нақты әсері мен бағаларын кез келген уақытта 2GIS пен Google Maps-тен оқи аласыз.",
      twoGisAction: "2GIS пікірлері",
      googleMapsAction: "Google Maps пікірлері",
    },
    contacts: {
      sectionNum: "05",
      sectionTag: "ҚОНАҚҚА КЕЛІҢІЗ",
      headline: "Бір кесе жылы кофеге күтеміз",
      subheadline:
        "Демалыссыз жұмыс істейміз — таңертең жұмысқа бара жатқанда да, кешке тыныққыңыз келгенде де соға кетіңіз.",
      hoursLabel: "Жұмыс уақыты",
      hoursValue: "Күн сайын 8:00-ден 22:00-ге дейін",
      phoneLabel: "Телефон және WhatsApp",
      whatsAppChat: "WhatsApp-қа жазу",
      instaLabel: "Біздің Instagram",
      mapBadge: "2GIS пен Google Maps-теміз",
      mapNotice:
        "Өзіңізге ыңғайлы картаны таңдаңыз — 2GIS немесе Google Maps жаяу не көлікпен дәл есігімізге дейін жол көрсетеді.",
      routeCta: "2GIS арқылы бағыт алу",
      openTwoGis: "2GIS-те ашу",
      openGoogleMaps: "Google Maps-те ашу",
    },
    footer: {
      quote: "«Әр кеседегі өнер.»",
      navTitle: "Бөлімдер",
      connectTitle: "Байланыс және мекенжай",
      personalBlog: "Жеке парақша",
      backToTop: "Жоғарыға",
      rights: "Барлық құқықтар қорғалған.",
      craftDeclaration:
        "QAZBEK’S COFFEE — 2024 жылы бариста Қазыбек ашқан тәуелсіз кофейня.",
      privacyNotice: "Артық жарнамасыз және бақылаусыз.",
    },
    storyPage: {
      heroTag: "ҚАЗЫБЕКТІҢ ТАРИХЫ",
      heroHeadline: "Кофеге деген ықылас қалай өз орнына айналды",
      p1: "QAZBEK’S COFFEE үлкен бизнес-жоспардан емес, адал әрі дәмді кофе дайындауға деген шын ниеттен басталды. Қазыбек жылдар бойы дәнді, суды, қуыру тәсілін зерттеп, ең бастысын түсінді: жақсы кофе — адамдарға деген құрмет.",
      p2: "2024 жылы өз кофейнясы есігін айқара ашты. Сөрелерде сирек дәндер, Давид мүсіні, Орхан Памук, Ремарк және қазақ әдебиетінің кітаптары тұр. Ал кофемашина артында күн сайын Қазыбектің өзі.",
      p3: "Мұнда ноутбукпен оңаша отыруға да, бес минутқа кіріп хәл сұрасуға да, бір сағат бойы асықпай демалуға да болады. Тұрақты қонақтардың талғамын есте сақтаймыз, жаңа қонаққа әрқашан қуанамыз.",
      principlesTag: "НЕГІЗГІ ҚҰНДЫЛЫҚТАР",
      principlesHeading: "QAZBEK’S COFFEE-дің үш қағидасы",
      principle1Title: "Адал дән",
      principle1Desc:
        "Әлсіз кофені сироппен бүркемелей салмаймыз. Жаңа қуырылған таза дәннің табиғи дәмі мен хош иісін ашамыз.",
      principle2Title: "Барда өзі тұрады",
      principle2Desc:
        "Қазыбек кофейняны алыстан бақыламайды — күн сайын қонақтарды өзі қарсы алып, дәм сапасын өзі қадағалайды.",
      principle3Title: "Жайлы орта",
      principle3Desc:
        "Кітаптар, жұмсақ жарық, жылы реңктер мен тыныш ырғақ — сәл кідіріп, тыныс алғың келетін мекен.",
      quoteTitle: "Басты ұстаным",
      quoteText:
        "«Кофе — тек ұйқы ашатын сусын емес. Ол өзіңе бөлінген қысқа үзіліс пен жақсы әңгіменің бастауы.»",
      ctaTraining: "Оқыту туралы білу",
    },
    trainingPage: {
      heroTag: "ҚАЗЫБЕКТЕН ОҚУ",
      heroHeadline: "Бар үстеліндегі жеке тәлімгерлік",
      intro:
        "Бариста мамандығын сенімді бастағысы келетін немесе кофені тереңірек түсінуді қалайтын жандарға арналған.",
      formatBadge: "100% НАҚТЫ ПРАКТИКА",
      formatTitle: "Жеке 1-ге 1, артық сөзсіз",
      formatDesc:
        "Кофемашинаға кезек күтіп тұратын үлкен топтар жоқ. Алғашқы сабақтан-ақ Қазыбекпен қатар тұрып, нағыз барда тәжірибе жасайсыз.",
      modulesTag: "БАҒДАРЛАМА",
      modulesTitle: "Тәжірибеде не үйренесіз?",
      modules: [
        {
          title: "1. Эспрессоны баптау",
          desc: "Тартылу, салмақ пен уақытты дәл үйлестіріп, эспрессоны әрдайым тәтті әрі теңгерімді шығару.",
        },
        {
          title: "2. Сүт және латте-арт",
          desc: "Ірі көпіршіксіз жылтыр сүт көбігін дайындау және жүрек, қызғалдақ, розетта сияқты өрнектер салу.",
        },
        {
          title: "3. Сүзгі және баламалы әдістер",
          desc: "V60 және қолмен демдеу тәсілдері: су, температура мен құю ырғағы кеседегі дәмді қалай өзгертетінін көру.",
        },
        {
          title: "4. Дәм сезу және каппинг",
          desc: "SCA дәм дөңгелегімен жұмыс: жидекті қышқылдықты, жаңғақты тәттілікті және демдеу қателерін ажырату.",
        },
      ],
      photoLabels: [
        "Кофемашинамен жұмыс",
        "SCA дәм дөңгелегі",
        "V60 қолмен демдеу",
      ],
      inquiryTag: "САБАҚҚА ЖАЗЫЛУ",
      inquiryTitle: "Өзіңізге ыңғайлы күндер мен бағдарламаны бірге таңдайық",
      inquiryNotice:
        "Қазыбекке тікелей жазыңыз — деңгейіңіз бен мақсатыңызды талқылап, бос күндерді белгілейміз.",
      whatsAppButton: "WhatsApp-қа жазу",
      instaFallback: "Instagram-ға жазу: @barista_kazybek",
    },
  },

  en: {
    common: {
      est: "SINCE 2024",
      brandName: "QAZBEK’S COFFEE",
      brandSubtitle: "Coffee Shop · Since 2024",
      tagline: "Art in every cup.",
      founderName: "Qazybek",
      founderRole: "Founder & Head Barista",
      routeButton: "Get Directions",
      whatsAppInquiry: "Message on WhatsApp",
      instagramFollow: "Coffee Shop Instagram",
      openDaily: "Every day from 8:00 to 22:00",
      dailyShort: "Open 7 days",
      contactFounder: "Message Qazybek",
      readMore: "Read the story",
      backToHome: "Back to Home",
      viewAllPhotos: "Show all photos",
      showLessPhotos: "Show less",
      photoCount: "photos",
      close: "Close",
      next: "Next",
      prev: "Previous",
      promoCta: "5+1 Promo",
    },
    nav: {
      home: "Home",
      story: "Story",
      gallery: "Gallery",
      training: "Training",
      contacts: "Contacts",
    },
    hero: {
      badge: "INDEPENDENT COFFEE HOUSE · KAZAKHSTAN",
      headlinePart1: "ART IN",
      headlinePart2: "EVERY CUP.",
      supporting:
        "A place you step into to catch your breath. Come for a velvety morning cappuccino, a quiet chapter with a book at noon, or an unhurried chat across the bar in the evening.",
      ctaRoute: "Route in 2GIS",
      ctaGoogleMaps: "Google Maps",
      ctaStory: "Qazybek’s Story",
      craftNote: "Qazybek stands behind the machine and brews your cup himself",
      statusOpen: "Open now · until 22:00",
      hoursTag: "Welcoming you daily",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "THE PERSON BEHIND THE BAR",
      headline: "The founder is your barista",
      subheadline:
        "In 2024, Qazybek opened his own neighborhood coffee house — not to run it from a back office, but to brew for guests in person every single day.",
      p1: "His morning starts at the grinder: tasting the first espresso shot, dialing the grind for today’s air, and remembering who likes their latte extra silky and who prefers a crisp pour-over.",
      p2: "No rush, no factory scripts. Just fresh specialty beans, attentive hands, and a cup worth savoring to the last sip.",
      quoteLabel: "From Qazybek",
      quote:
        "“I don’t manage from a desk — I stand behind the bar and put my own name behind every cup you hold.”",
      values: [
        "Personally behind the espresso bar from open to close",
        "Freshly roasted specialty beans with clean, honest flavor",
        "Warm conversation and hands-on 1-on-1 barista training",
      ],
      cta: "Read the full story",
    },
    gallery: {
      sectionNum: "02",
      sectionTag: "REAL MOMENTS",
      headline: "Life inside the coffee house",
      subheadline:
        "No staged studios — just morning light through the window, steam rising off the cup, books on the shelf, and craft at the bar.",
      exhibitionNote: "Every photo was taken inside QAZBEK’S COFFEE in Kazakhstan.",
      filterAll: "All photos",
      filterDrinks: "Drinks",
      filterCraft: "At the bar",
      filterSpace: "Interior",
      filterCulture: "Details",
    },
    trainingTeaser: {
      sectionNum: "03",
      sectionTag: "BARISTA TRAINING",
      headline: "Learn to brew coffee for real",
      subheadline:
        "One-on-one practical sessions with Qazybek right behind a working coffee bar.",
      p1: "No crowded classrooms or dry slides. From minute one, you step behind a commercial espresso machine, taste, adjust, practice your pour, and walk out with real confidence.",
      highlights: [
        "Dialing in espresso and mastering a commercial coffee machine",
        "Steaming glossy microfoam and steady hands for latte art",
        "Tasting with the SCA Flavor Wheel to spot sweetness and acidity",
        "Flexible schedule tailored to you with 100% mentor focus",
      ],
      photoTag: "Real bar practice",
      photoCaption: "V60 · Espresso dialing · SCA sensory",
      formatBadgeTitle: "1-on-1 Mentorship",
      formatBadgeSub: "Just you, the mentor, and hands-on practice",
      cta: "See the program",
      whatsAppCta: "Ask on WhatsApp",
    },
    reviews: {
      sectionNum: "04",
      sectionTag: "GUEST REVIEWS",
      headline: "What our regulars say",
      subheadline:
        "The best compliment is seeing familiar faces return for their morning cup day after day.",
      verifiedTag: "Honest guest feedback",
      notice:
        "We never invent reviews for our website. You can read real ratings and unfiltered comments from our guests directly on 2GIS and Google Maps.",
      twoGisAction: "Reviews on 2GIS",
      googleMapsAction: "Reviews on Google Maps",
    },
    contacts: {
      sectionNum: "05",
      sectionTag: "COME VISIT",
      headline: "Drop by for a cup",
      subheadline:
        "Open seven days a week — swing by on your morning commute or unwind here in the evening.",
      hoursLabel: "Opening hours",
      hoursValue: "Every day from 8:00 to 22:00",
      phoneLabel: "Phone & WhatsApp",
      whatsAppChat: "Chat on WhatsApp",
      instaLabel: "Our Instagram",
      mapBadge: "Find us on 2GIS & Google Maps",
      mapNotice:
        "Choose your preferred map — 2GIS or Google Maps will guide you on foot or by car straight to our front door.",
      routeCta: "Get directions in 2GIS",
      openTwoGis: "Open in 2GIS",
      openGoogleMaps: "Open in Google Maps",
    },
    footer: {
      quote: "“Art in every cup.”",
      navTitle: "Explore",
      connectTitle: "Contact & Visit",
      personalBlog: "Personal page",
      backToTop: "Back to top",
      rights: "All rights reserved.",
      craftDeclaration:
        "QAZBEK’S COFFEE — an independent coffee house opened by barista Qazybek in 2024.",
      privacyNotice: "No ad trackers or intrusive cookies.",
    },
    storyPage: {
      heroTag: "QAZYBEK’S STORY",
      heroHeadline: "How a love for honest coffee became a place of its own",
      p1: "QAZBEK’S COFFEE didn’t start with a franchise pitch — it started with a simple desire to serve genuinely great coffee. For years Qazybek studied beans, water, and roasting, and learned the most important lesson: great coffee is always about people.",
      p2: "In 2024, his own coffee house opened its doors. On the shelves you’ll find rare specialty beans, a bust of David, and well-loved books by Orhan Pamuk, Remarque, and Kazakh classics — and behind the machine stands Qazybek himself.",
      p3: "It’s an easy place to open your laptop alone, stop by for a five-minute hello, or linger for an hour. We remember how regulars take their coffee and always love meeting someone new.",
      principlesTag: "WHAT GUIDES US",
      principlesHeading: "Three rules of QAZBEK’S COFFEE",
      principle1Title: "Honest beans",
      principle1Desc:
        "We never hide weak coffee under heavy syrups. We brew fresh beans to bring out their natural sweetness and aroma.",
      principle2Title: "Hands on the bar",
      principle2Desc:
        "Qazybek doesn’t run things from afar — he greets guests every day and keeps the flavor standard personal.",
      principle3Title: "Warm atmosphere",
      principle3Desc:
        "Books, soft light, thoughtful details, and an unhurried pace — a quiet corner where you can exhale.",
      quoteTitle: "Core belief",
      quoteText:
        "“Coffee isn’t just fuel to wake up. It’s a brief pause for yourself and an open door to a good conversation.”",
      ctaTraining: "Explore barista training",
    },
    trainingPage: {
      heroTag: "TRAIN WITH QAZYBEK",
      heroHeadline: "Personal mentorship behind a real coffee bar",
      intro:
        "Made for anyone ready to step into the barista craft or finally understand what makes a cup truly shine.",
      formatBadge: "100% HANDS-ON",
      formatTitle: "One-on-one, zero filler",
      formatDesc:
        "No crowded groups waiting in line for one steam wand. From the very first session, you work side by side with Qazybek behind the bar.",
      modulesTag: "CURRICULUM",
      modulesTitle: "What you’ll master in practice",
      modules: [
        {
          title: "1. Dialing in espresso",
          desc: "Balancing grind size, dose, and extraction time so every shot pulls sweet, rich, and consistent.",
        },
        {
          title: "2. Milk texture & latte art",
          desc: "Steaming glossy microfoam without big bubbles and pouring hearts, tulips, rosettas, and signature patterns.",
        },
        {
          title: "3. Filter & pour-over",
          desc: "Brewing V60 and manual methods: seeing how water, temperature, and pour rhythm transform the cup.",
        },
        {
          title: "4. Tasting & cupping",
          desc: "Using the SCA Flavor Wheel in real life to recognize berry brightness, nutty sweetness, and brew flaws.",
        },
      ],
      photoLabels: [
        "Commercial espresso bar",
        "SCA Flavor Wheel",
        "Manual V60 brewing",
      ],
      inquiryTag: "BOOK YOUR SESSIONS",
      inquiryTitle: "Let’s tailor the dates and focus to your goals",
      inquiryNotice:
        "Message Qazybek directly — we’ll talk through your level, goals, and pick open dates that fit your schedule.",
      whatsAppButton: "Message on WhatsApp",
      instaFallback: "Message on Instagram @barista_kazybek",
    },
  },

  tr: {
    common: {
      est: "2024’TEN BERİ",
      brandName: "QAZBEK’S COFFEE",
      brandSubtitle: "Kahve Evi · 2024’ten beri",
      tagline: "Her fincanda sanat.",
      founderName: "Qazybek",
      founderRole: "Kurucu ve Baş Barista",
      routeButton: "Yol Tarifi Al",
      whatsAppInquiry: "WhatsApp’tan Yaz",
      instagramFollow: "Kahve Evi Instagram",
      openDaily: "Her gün 8:00 – 22:00 arası açık",
      dailyShort: "Haftanın 7 günü",
      contactFounder: "Qazybek’e Yaz",
      readMore: "Hikayeyi oku",
      backToHome: "Ana sayfaya dön",
      viewAllPhotos: "Tüm fotoğrafları gör",
      showLessPhotos: "Daha az göster",
      photoCount: "fotoğraf",
      close: "Kapat",
      next: "İleri",
      prev: "Geri",
      promoCta: "5+1 Kampanya",
    },
    nav: {
      home: "Ana Sayfa",
      story: "Hikaye",
      gallery: "Galeri",
      training: "Eğitim",
      contacts: "İletişim",
    },
    hero: {
      badge: "KAZAKİSTAN’DA BAĞIMSIZ KAHVE EVİ",
      headlinePart1: "HER FİNCANDA",
      headlinePart2: "BİR SANAT.",
      supporting:
        "Koşturmacadan sıyrılıp derin bir nefes almak için uğrayacağınız sıcak bir durak. Sabah yumuşak bir kapuçino, öğlen kitapla dingin bir mola, akşam bar başında samimi bir sohbet.",
      ctaRoute: "2GIS Yol Tarifi",
      ctaGoogleMaps: "Google Maps",
      ctaStory: "Qazybek’in Hikayesi",
      craftNote: "Qazybek makinenin başında durur ve kahvenizi bizzat hazırlar",
      statusOpen: "Şu an açık · 22:00’ye kadar",
      hoursTag: "Her gün bekliyoruz",
    },
    founderTeaser: {
      sectionNum: "01",
      sectionTag: "BARIN BAŞINDAKİ USTA",
      headline: "Kurucusu her gün barın başında",
      subheadline:
        "2024 yılında Qazybek, uzaktan yönetmek için değil, misafirlerine her gün kendi elleriyle kahve hazırlamak için kendi kahve evini açtı.",
      p1: "Sabahı değirmenin başında başlıyor: ilk espressoyu tadıyor, o günün havasına göre öğütmeyi ayarlıyor ve müdavimlerin kahvesini nasıl sevdiğini tek tek hatırlıyor.",
      p2: "Burada acele de ezber de yok. Sadece taze çekirdek, özenli eller ve son yudumuna kadar keyifle içilen bir fincan var.",
      quoteLabel: "Qazybek’ten",
      quote:
        "“Bir ofisten yönetmiyorum — her gün barın başındayım ve elinizdeki her fincanın tadından bizzat sorumluyum.”",
      values: [
        "Açılıştan kapanışa kadar bizzat barın başında",
        "Temiz ve dengeli tada sahip taze nitelikli çekirdekler",
        "Samimi sohbet ve sıfırdan birebir barista eğitimi",
      ],
      cta: "Hikayenin tamamını oku",
    },
    gallery: {
      sectionNum: "02",
      sectionTag: "GERÇEK ANLAR",
      headline: "Kahve evinden doğal kareler",
      subheadline:
        "Stüdyo kurgusu yok — sadece pencereden sızan gün ışığı, fincandan yükselen buhar, raflardaki kitaplar ve bardaki emek.",
      exhibitionNote: "Tüm fotoğraflar Kazakistan’daki QAZBEK’S COFFEE’de çekildi.",
      filterAll: "Tümü",
      filterDrinks: "İçecekler",
      filterCraft: "Bar başında",
      filterSpace: "Mekan",
      filterCulture: "Detaylar",
    },
    trainingTeaser: {
      sectionNum: "03",
      sectionTag: "BARİSTA EĞİTİMİ",
      headline: "Kahveyi gerçekten demlemeyi öğrenin",
      subheadline:
        "Baş barista Qazybek ile çalışan bir kahve barının arkasında birebir uygulamalı eğitim.",
      p1: "Kalabalık sınıflar ve sıkıcı slaytlar yok. İlk dakikadan itibaren profesyonel espresso makinesinin başına geçer, tadar, ayarlar ve elinizde gerçek bir ustalıkla çıkarsınız.",
      highlights: [
        "Profesyonel espresso makinesinde öğütme ve tat kalibrasyonu",
        "İpeksi süt köpüğü ve latte sanatı için el pratiği",
        "SCA Lezzet Çarkı ile tatlılık ve asiditeyi ayırt etme",
        "Size özel esnek takvim ve eğitmenin tam ilgisi",
      ],
      photoTag: "Bar başında gerçek pratik",
      photoCaption: "V60 · Espresso kalibrasyonu · SCA duyusal tadım",
      formatBadgeTitle: "Birebir 1’e 1 Format",
      formatBadgeSub: "Sadece siz, usta ve uygulamalı pratik",
      cta: "Programı incele",
      whatsAppCta: "WhatsApp’tan sor",
    },
    reviews: {
      sectionNum: "04",
      sectionTag: "MİSAFİR YORUMLARI",
      headline: "Bize uğrayanlar ne diyor?",
      subheadline:
        "En güzel övgü, sabah kahvesi için kapımızı tekrar tekrar çalan tanıdık yüzler.",
      verifiedTag: "Gerçek misafir değerlendirmeleri",
      notice:
        "Siteye kurgu yorum yazmıyoruz. Misafirlerimizin samimi düşüncelerini ve puanlarını doğrudan 2GIS ve Google Maps üzerinde görebilirsiniz.",
      twoGisAction: "2GIS yorumları",
      googleMapsAction: "Google Maps yorumları",
    },
    contacts: {
      sectionNum: "05",
      sectionTag: "BEKLERİZ",
      headline: "Bir fincan kahveye uğrayın",
      subheadline:
        "Haftanın her günü açığız — sabah işe giderken ya da akşam günün yorgunluğunu atmak için buyurun.",
      hoursLabel: "Çalışma saatleri",
      hoursValue: "Her gün 8:00 – 22:00",
      phoneLabel: "Telefon ve WhatsApp",
      whatsAppChat: "WhatsApp’tan yazın",
      instaLabel: "Instagram hesabımız",
      mapBadge: "2GIS ve Google Maps’teyiz",
      mapNotice:
        "Size uygun haritayı seçin — 2GIS veya Google Maps sizi yürüyerek ya da araçla doğrudan kapımıza kadar getirsin.",
      routeCta: "2GIS ile yol tarifi al",
      openTwoGis: "2GIS’te aç",
      openGoogleMaps: "Google Maps’te aç",
    },
    footer: {
      quote: "“Her fincanda sanat.”",
      navTitle: "Sayfalar",
      connectTitle: "İletişim ve Konum",
      personalBlog: "Kişisel hesap",
      backToTop: "Yukarı çık",
      rights: "Tüm hakları saklıdır.",
      craftDeclaration:
        "QAZBEK’S COFFEE — 2024 yılında barista Qazybek tarafından kurulan bağımsız kahve evi.",
      privacyNotice: "Reklam takipçisi ve gereksiz çerez içermez.",
    },
    storyPage: {
      heroTag: "QAZYBEK’İN HİKAYESİ",
      heroHeadline: "İyi kahve tutkusu nasıl kendi yuvasına dönüştü",
      p1: "QAZBEK’S COFFEE büyük bir zincir planıyla değil, dürüst ve gerçekten lezzetli kahve yapma arzusuyla başladı. Qazybek yıllarca çekirdeği, suyu ve kavurmayı öğrendi; en sonunda en önemli şeyi gördü: iyi kahve her zaman insanlarla ilgilidir.",
      p2: "2024’te kendi kahve evinin kapılarını açtı. Raflarda seçkin çekirdekler, Davut büstü, Orhan Pamuk, Remarque ve Kazak edebiyatı kitapları var. Makinenin arkasında ise her gün Qazybek’in kendisi.",
      p3: "Bilgisayarınızı açıp sessizce çalışmak, beş dakikalığına selam vermek ya da bir saat oyalanmak için rahat bir yer. Müdavimlerin damak tadını hatırlar, her yeni misafirle tanışmaktan mutluluk duyarız.",
      principlesTag: "TEMEL İLKELERİMİZ",
      principlesHeading: "QAZBEK’S COFFEE’nin üç kuralı",
      principle1Title: "Dürüst çekirdek",
      principle1Desc:
        "Zayıf kahveyi şurupların arkasına saklamıyoruz. Taze çekirdeğin kendi tatlılığını ve aromasını öne çıkarıyoruz.",
      principle2Title: "Bizzat barın başında",
      principle2Desc:
        "Qazybek uzaktan izlemez — her gün misafirleri karşılar ve fincandaki standardı kendi elleriyle korur.",
      principle3Title: "Sıcak atmosfer",
      principle3Desc:
        "Kitaplar, yumuşak ışık, özenli detaylar ve sakin bir tempo — biraz yavaşlayıp soluklanacağınız bir köşe.",
      quoteTitle: "Ana düşüncemiz",
      quoteText:
        "“Kahve sadece uyanmak için içilen bir şey değil. Kendinize ayırdığınız kısa bir mola ve güzel bir sohbetin bahanesidir.”",
      ctaTraining: "Eğitim hakkında bilgi al",
    },
    trainingPage: {
      heroTag: "QAZYBEK İLE EĞİTİM",
      heroHeadline: "Gerçek bir kahve barında birebir mentorluk",
      intro:
        "Barista mesleğine sağlam bir adım atmak ya da kahveyi gerçekten anlamak isteyenler için hazırlandı.",
      formatBadge: "%100 UYGULAMALI",
      formatTitle: "Birebir, gereksiz teori olmadan",
      formatDesc:
        "Makine sırası beklenen kalabalık gruplar yok. İlk dersten itibaren Qazybek ile yan yana, gerçek barın arkasında çalışırsınız.",
      modulesTag: "PROGRAM",
      modulesTitle: "Pratikte neler öğreneceksiniz?",
      modules: [
        {
          title: "1. Espresso kalibrasyonu",
          desc: "Öğütme, gramaj ve akış süresini dengede tutarak her seferinde tatlı ve dengeli espresso almayı öğrenmek.",
        },
        {
          title: "2. Süt dokusu ve latte sanatı",
          desc: "Büyük kabarcıklar olmadan parlak süt köpüğü hazırlamak ve kalp, lale, rozetta desenlerini rahatça dökmek.",
        },
        {
          title: "3. Filtre ve manuel demleme",
          desc: "V60 ve el demleme yöntemleri: su, sıcaklık ve döküş hızının fincandaki tadı nasıl değiştirdiğini görmek.",
        },
        {
          title: "4. Tadım ve cupping",
          desc: "SCA Lezzet Çarkı ile meyveli asiditeyi, fındıksı tatlılığı ve demleme hatalarını pratikte ayırt etmek.",
        },
      ],
      photoLabels: [
        "Espresso makinesi pratiği",
        "SCA Lezzet Çarkı",
        "V60 manuel demleme",
      ],
      inquiryTag: "EĞİTİM KAYDI",
      inquiryTitle: "Hedeflerinize uygun günleri ve içeriği birlikte seçelim",
      inquiryNotice:
        "Qazybek’e doğrudan yazın — seviyenizi, hedeflerinizi konuşalım ve size uyan tarihleri belirleyelim.",
      whatsAppButton: "WhatsApp’tan Yaz",
      instaFallback: "Instagram’dan yaz: @barista_kazybek",
    },
  },
};
