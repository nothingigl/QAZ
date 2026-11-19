export interface GalleryItem {
  id: string;
  src: string;
  alt: {
    ru: string;
    kk: string;
    en: string;
    tr: string;
  };
  caption: {
    ru: string;
    kk: string;
    en: string;
    tr: string;
  };
  category: "culture" | "drinks" | "founder" | "space" | "craft";
  featured: boolean; // First 6 for homepage asymmetric grid
  gridSpan?: string; // desktop editorial layout
  aspect?: "portrait" | "landscape" | "square";
}

export const galleryItems: GalleryItem[] = [
  {
    id: "pegasus-latte-art",
    src: "/images/gallery/01-latte-art-pegasus.jpg",
    alt: {
      ru: "Подача капучино с авторским латте-артом «Крылатый Пегас»",
      kk: "Қолдан жасалған «Қанатты пырақ» латте-арты бар капучино ұсыну",
      en: "Cappuccino serving with signature winged Pegasus latte art",
      tr: "Özgün kanatlı Pegasus latte sanatı ile servis edilen kapuçino",
    },
    caption: {
      ru: "Шелковистая текстура молока и авторский латте-арт от основателя",
      kk: "Сүттің жібектей құрылымы және шеберден арнайы латте-арт",
      en: "Silky milk microfoam and signature latte art crafted by the founder",
      tr: "İpeksi süt köpüğü ve kurucunun ellerinden özel latte sanatı",
    },
    category: "drinks",
    featured: true,
    gridSpan: "col-span-2 md:col-span-7 md:row-span-2",
    aspect: "portrait",
  },
  {
    id: "founder-kazybek",
    src: "/images/gallery/02-founder-kazybek.jpg",
    alt: {
      ru: "Основатель и шеф-бариста Қазыбек за стойкой QAZBEK'S COFFEE",
      kk: "QAZBEK'S COFFEE негізін қалаушы және бас бариста Қазыбек",
      en: "Founder and head barista Qazybek at the coffee bar",
      tr: "Kurucu ve baş barista Qazybek barın başında",
    },
    caption: {
      ru: "Қазыбек — лично за кофемашиной каждый день",
      kk: "Қазыбек — күн сайын кофемашина басында өз қолымен әзірлейді",
      en: "Qazybek — personally behind the espresso machine every day",
      tr: "Qazybek — her gün bizzat kahve makinesinin başında",
    },
    category: "founder",
    featured: true,
    gridSpan: "col-span-1 md:col-span-5 md:row-span-1",
    aspect: "landscape",
  },
  {
    id: "david-bust-coffee",
    src: "/images/gallery/03-david-bust-coffee.jpg",
    alt: {
      ru: "Бюст Давида и лот спешелти кофе Эфиопия 90+ на полке",
      kk: "Давид мүсіні және сөредегі 90+ балдық Эфиопия спешелти кофесі",
      en: "Bust of David and 90+ cup score Ethiopia specialty lot",
      tr: "Davut büstü ve 90+ puanlık Etiyopya nitelikli kahve çekirdekleri",
    },
    caption: {
      ru: "«Искусство в каждой чашке.» — союз классической эстетики и спешелти кофе",
      kk: "«Әр кеседегі өнер.» — классикалық мәдениет пен спешелти үндестігі",
      en: "“Art in every cup.” — where classical sculpture meets 90+ specialty coffee",
      tr: "“Her fincanda sanat.” — klasik estetik ve nitelikli kahvenin buluşması",
    },
    category: "culture",
    featured: true,
    gridSpan: "col-span-1 md:col-span-5 md:row-span-1",
    aspect: "portrait",
  },
  {
    id: "espresso-craft",
    src: "/images/gallery/04-espresso-craft.jpg",
    alt: {
      ru: "Профессиональная двухгруппная эспрессо-машина под давлением 1.10 бар",
      kk: "1.10 бар қысымдағы кәсіби екі топты эспрессо машинасы",
      en: "Commercial double-group espresso machine dialed to 1.10 bar",
      tr: "1.10 bar basınçta çalışan profesyonel espresso makinesi",
    },
    caption: {
      ru: "Прецизионный контроль давления и температуры (121°C) для идеальной экстракции",
      kk: "Мінсіз экстракция үшін температура (121°C) мен қысымды дәл бақылау",
      en: "Precision pressure and temperature (121°C) calibration for optimal extraction",
      tr: "Kusursuz ekstraksiyon için hassas basınç ve sıcaklık (121°C) ayarı",
    },
    category: "craft",
    featured: true,
    gridSpan: "col-span-1 md:col-span-4 md:row-span-1",
    aspect: "portrait",
  },
  {
    id: "bumble-coffee",
    src: "/images/gallery/05-bumble-coffee.jpg",
    alt: {
      ru: "Освежающий слоеный бамбл-кофе со свежевыжатым апельсиновым соком",
      kk: "Жаңа сығылған апельсин шырыны қосылған салқын бамбл-кофе",
      en: "Refreshing layered Bumble coffee with freshly squeezed orange juice",
      tr: "Taze portakal suyu ile hazırlanan ferahlatıcı katmanlı Bumble kahve",
    },
    caption: {
      ru: "Авторский бамбл-кофе с фирменным знаком QAZBEK’S COFFEE",
      kk: "QAZBEK’S COFFEE фирмалық белгісі бар авторлық бамбл",
      en: "Signature layered iced bumble with the authentic atelier seal",
      tr: "QAZBEK’S COFFEE mühürlü imza soğuk bumble kahvesi",
    },
    category: "drinks",
    featured: true,
    gridSpan: "col-span-1 md:col-span-4 md:row-span-1",
    aspect: "portrait",
  },
  {
    id: "books-culture",
    src: "/images/gallery/06-books-culture.jpg",
    alt: {
      ru: "Уголок литературы: Орхан Памук, Ремарк, казахские национальные традиции",
      kk: "Әдебиет бұрышы: Орхан Памук, Ремарк, ұлттық салт-дәстүрлер кітаптары",
      en: "Atelier library: Orhan Pamuk, Remarque, and Kazakh cultural traditions",
      tr: "Atölye kitaplığı: Orhan Pamuk, Remarque ve Kazak kültürel gelenekleri",
    },
    caption: {
      ru: "Кофейная культура, вдохновленная книгами и беседами о вечном",
      kk: "Кітаптар мен мәнді әңгімелерден шабыт алған кофенің тыныш әлемі",
      en: "Coffee culture nurtured by literature, slow conversations and warmth",
      tr: "Edebiyat, derin sohbetler ve samimiyetle harmanlanan kahve kültürü",
    },
    category: "culture",
    featured: true,
    gridSpan: "col-span-2 md:col-span-4 md:row-span-1",
    aspect: "portrait",
  },
  // Additional atelier photographs for full collection
  {
    id: "v60-filter",
    src: "/images/gallery/07-v60-pour-over.jpg",
    alt: {
      ru: "Ручное заваривание фильтр-кофе в сервере Hario V60",
      kk: "Hario V60 серверинде сүзгі кофені қолмен демдеу",
      en: "Manual pour-over filter brew in a Hario V60 glass server",
      tr: "Hario V60 cam sürahide el yapımı filtre kahve demleme",
    },
    caption: {
      ru: "Чистая чашка ручного заваривания: раскрытие терруара и тонких цветочных нот",
      kk: "Қолмен демделген таза кесе: кофе дәнінің ерекше гүлді ноталары",
      en: "Clean pour-over cup highlighting terroir clarity and delicate floral notes",
      tr: "Teruar berraklığını ve çiçeksi notaları öne çıkaran temiz bir demleme",
    },
    category: "craft",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "entrance-neon",
    src: "/images/gallery/08-entrance-neon.jpg",
    alt: {
      ru: "Входная группа QAZBEK’S COFFEE: время работы 8:00–22:00 демалыссыз",
      kk: "QAZBEK’S COFFEE кіреберісі: жұмыс уақыты 8:00–22:00 демалыссыз",
      en: "Entrance of QAZBEK’S COFFEE: open 8:00–22:00 daily",
      tr: "QAZBEK’S COFFEE girişi: her gün 8:00–22:00 açık",
    },
    caption: {
      ru: "Теплый свет кофейни встречает гостей каждый день без выходных",
      kk: "Кофенің жайлы жарығы қонақтарды күн сайын демалыссыз күтеді",
      en: "Warm atelier light welcoming guests seven days a week",
      tr: "Haftanın 7 günü misafirlerini ağırlayan sıcacık kahve atölyesi",
    },
    category: "space",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "flavor-wheel",
    src: "/images/gallery/09-flavor-wheel.jpg",
    alt: {
      ru: "Колесо вкусов и дескрипторов кофе SCA на стене кофейни",
      kk: "Қабырғадағы SCA кофе дәмдері мен дескрипторлары дөңгелегі",
      en: "SCA Coffee Taster's Flavor Wheel on the atelier wall",
      tr: "Atölye duvarında SCA Kahve Tadımcı Lezzet Çarkı",
    },
    caption: {
      ru: "Основа профессионального каппинга и обучения будущих бариста",
      kk: "Кәсіби каппинг пен болашақ баристаларды оқытудың негізі",
      en: "The sensory foundation for cupping and aspiring barista training",
      tr: "Duyusal tadım ve barista eğitiminin profesyonel temeli",
    },
    category: "craft",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "brazil-sack",
    src: "/images/gallery/10-brazil-sack.jpg",
    alt: {
      ru: "Оригинальный джутовый мешок кофе Бразилия Cerrado Mineiro",
      kk: "Бразилия Cerrado Mineiro кофесінің түпнұсқа кендір қабы",
      en: "Authentic Brazil Cerrado Mineiro coffee burlap bag",
      tr: "Orijinal Brezilya Cerrado Mineiro kahve çuvalı",
    },
    caption: {
      ru: "Зерно с прямым подтверждением происхождения и высокого грейда",
      kk: "Шығу тегі мен жоғары сапасы расталған тікелей жеткізілетін дән",
      en: "Certified single origin beans sourced with traceable craftsmanship",
      tr: "Doğrudan üreticisinden temin edilen tescilli kökenli kahve çekirdekleri",
    },
    category: "culture",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "specialty-geisha",
    src: "/images/gallery/11-specialty-geisha.jpg",
    alt: {
      ru: "Редкие сорта: Гватемала Finca El Injerto Geisha и Эфиопия",
      kk: "Сирек сұрыптар: Гватемала Finca El Injerto Geisha және Эфиопия",
      en: "Rare micro-lots: Guatemala Finca El Injerto Geisha and Ethiopia",
      tr: "Nadir mikro-lotlar: Guatemala Finca El Injerto Geisha ve Etiyopya",
    },
    caption: {
      ru: "Коллекция микролотов с выдающимся вкусовым профилем",
      kk: "Ерекше дәмдік профилі бар арнайы микролоттар жинағы",
      en: "Curated micro-lot selection with extraordinary sensory complexity",
      tr: "Olağanüstü aroma profiline sahip özenle seçilmiş mikro-lotlar",
    },
    category: "drinks",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "manual-grinder",
    src: "/images/gallery/12-manual-grinder.jpg",
    alt: {
      ru: "Ручная кофемолка с прецизионными жерновами и гейзерная кофеварка",
      kk: "Дәлдігі жоғары қол кофе тартқышы және гейзерлік шәйнек",
      en: "Precision manual coffee grinder with steel burrs and moka pot",
      tr: "Çelik dişli hassas el değirmeni ve moka pot",
    },
    caption: {
      ru: "Каждый грамм помола имеет значение",
      kk: "Тартылған кофенің әрбір граммы мен өлшемі маңызды",
      en: "Every single gram and micron of grind matters",
      tr: "Öğütmenin her bir gramı ve mikronu lezzeti belirler",
    },
    category: "craft",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "wall-cherries",
    src: "/images/gallery/13-wall-cherries.jpg",
    alt: {
      ru: "Художественная роспись стены: спелые кофейные ягоды на ветви",
      kk: "Қабырғадағы қолдан салынған сурет: бұтақтағы піскен кофе жидектері",
      en: "Hand-painted wall mural depicting ripe red coffee cherries",
      tr: "Dalında olgunlaşmış kahve meyvelerini betimleyen el yapımı duvar resmi",
    },
    caption: {
      ru: "Интерьерная живопись, напоминающая о пути зерна от ростка к чашке",
      kk: "Дәннің ағаштан кесеге дейінгі қасиетті сапарын бейнелейтін өнер",
      en: "Atelier mural commemorating the coffee bean's journey from crop to cup",
      tr: "Çekirdeğin fideden fincana uzanan kutsal yolculuğunu anlatan sanat",
    },
    category: "space",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "window-coffee",
    src: "/images/gallery/14-window-coffee.jpg",
    alt: {
      ru: "Чашка капучино на деревянном столике у окна",
      kk: "Терезе жанындағы ағаш үстелдегі капучино кесесі",
      en: "Cup of cappuccino on the wooden windowsill table",
      tr: "Pencere kenarındaki ahşap masada sıcak bir fincan kapuçino",
    },
    caption: {
      ru: "Утренний свет и медитативный покой первого глотка",
      kk: "Таңғы жарық пен алғашқы ұрттамның тыныштығы",
      en: "Morning light and the quiet meditation of the first sip",
      tr: "Sabah ışığı ve ilk yudumun huzur dolu dinginliği",
    },
    category: "space",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "glass-reflections",
    src: "/images/gallery/15-glass-reflections.jpg",
    alt: {
      ru: "Вечерние блики в стекле бара и бокалы для напитков",
      kk: "Бар шынысындағы кешкі шағылыстар мен шыны ыдыстар",
      en: "Evening reflections in the bar glass and artisanal glassware",
      tr: "Bar camındaki akşam yansımaları ve zarif kadehler",
    },
    caption: {
      ru: "Атмосфера теплого света и продуманных деталей",
      kk: "Жылы жарық пен ойластырылған детальдардың үйлесімі",
      en: "Atmosphere composed of warm light and thoughtful nuances",
      tr: "Sıcak ışık ve incelikle düşünülmüş detayların atmosferi",
    },
    category: "space",
    featured: false,
    aspect: "portrait",
  },
  {
    id: "collectible-figures",
    src: "/images/gallery/16-collectible-figures.jpg",
    alt: {
      ru: "Коллекционная полочка с фигурками персонажей и пачкой кофе",
      kk: "Кейіпкерлер мүсіндері мен кофе қорабы бар сөре",
      en: "Collectible shelf with beloved figures and coffee packages",
      tr: "Sevimli figürler ve özel kahve paketlerinin bulunduğu ahşap raf",
    },
    caption: {
      ru: "Уютные личные детали, создающие домашний характер кофейни",
      kk: "Кофейняға ерекше жылулық пен жан сыйлайтын жеке бөлшектер",
      en: "Cozy personal accents giving the atelier its distinct, welcoming soul",
      tr: "Mekana samimi ve yaşayan bir ruh katan kişisel dokunuşlar",
    },
    category: "space",
    featured: false,
    aspect: "portrait",
  },
];
