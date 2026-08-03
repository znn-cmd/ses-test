export type Lang = "ru" | "tr" | "en";

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "ru", label: "Русский", short: "RU" },
  { code: "en", label: "English", short: "EN" },
  { code: "tr", label: "Türkçe", short: "TR" },
];

export type ApartmentType = {
  code: string;
  badge?: string;
  name: string;
  gross: string;
  net?: string;
  priceFrom: string;
  desc: string;
  details: string[];
};

export type Amenity = {
  icon: string;
  title: string;
  items: string[];
};

export type Dict = {
  dir: "ltr";
  nav: {
    about: string;
    apartments: string;
    amenities: string;
    gallery: string;
    payment: string;
    location: string;
    contact: string;
  };
  cta: {
    primary: string;
    secondary: string;
    whatsapp: string;
    call: string;
    priceList: string;
  };
  hero: {
    brandTag: string;
    title1: string;
    title2: string;
    subtitle: string;
    bullets: string[];
    scroll: string;
  };
  stats: { value: string; label: string }[];
  about: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    highlights: { title: string; desc: string }[];
    note: string;
  };
  apartments: {
    kicker: string;
    title: string;
    subtitle: string;
    grossLabel: string;
    netLabel: string;
    fromLabel: string;
    detailsLabel: string;
    closeLabel: string;
    types: ApartmentType[];
    note: string;
  };
  amenities: {
    kicker: string;
    title: string;
    subtitle: string;
    groups: Amenity[];
    note: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    tabs: { exterior: string; infrastructure: string; apartments: string };
  };
  payment: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: { step: string; title: string; desc: string }[];
    note: string;
  };
  campaign: {
    kicker: string;
    title: string;
    subtitle: string;
    colHeaders: string[];
    rowLabels: string[];
    cells: string[][];
    bonusTitle: string;
    bonus: string;
  };
  prices: {
    kicker: string;
    title: string;
    subtitle: string;
    fromWord: string;
    disclaimer: string;
  };
  location: {
    kicker: string;
    title: string;
    lead: string;
    features: { title: string; desc: string }[];
    mapCta: string;
    mapTitle: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    form: {
      name: string;
      phone: string;
      email: string;
      interest: string;
      interestOptions: string[];
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      consent: string;
    };
    directTitle: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contactsTitle: string;
    rights: string;
    disclaimer: string;
    developer: string;
  };
};

const ru: Dict = {
  dir: "ltr",
  nav: {
    about: "О проекте",
    apartments: "Планировки",
    amenities: "Инфраструктура",
    gallery: "Галерея",
    payment: "Оплата",
    location: "Локация",
    contact: "Контакты",
  },
  cta: {
    primary: "Получить прайс-лист",
    secondary: "Смотреть планировки",
    whatsapp: "Написать в WhatsApp",
    call: "Позвонить",
    priceList: "Запросить цены и планы",
  },
  hero: {
    brandTag: "SES CONSTRUCTION · АЛАНИЯ",
    title1: "SES",
    title2: "MANSION",
    subtitle: "Современная жизнь в районе Клеопатры",
    bullets: ["300 м до моря", "Район Saray", "Ограниченное число квартир"],
    scroll: "Листайте вниз",
  },
  stats: [
    { value: "300 м", label: "до пляжа Клеопатры" },
    { value: "27", label: "квартир в продаже" },
    { value: "3 615 м²", label: "площадь участка" },
    { value: "2", label: "жилых блока" },
  ],
  about: {
    kicker: "О проекте",
    title: "Ограниченное предложение, высокая ценность",
    lead: "Проект низкой плотности для избранного образа жизни",
    paragraphs: [
      "SES Mansion сочетает центральное расположение, пешую доступность к знаменитому пляжу Клеопатры и полноценную инфраструктуру — редкое предложение для одной из самых востребованных частей Алании.",
      "В нескольких минутах ходьбы находятся магазины, рестораны, набережная, туристический центр и вся необходимая городская инфраструктура.",
    ],
    highlights: [
      { title: "Два жилых блока", desc: "Проект с продуманной архитектурой и сбалансированной застройкой." },
      { title: "27 квартир в продаже", desc: "Камерная и приватная атмосфера." },
      { title: "3 615,99 м² участка", desc: "Сбалансированная застройка с ощущением простора." },
      { title: "Ограниченный объём", desc: "Малое число квартир повышает инвестиционную ценность." },
    ],
    note: "Идеально для тех, кто ищет бутик-формат и низкую плотность в центре Алании.",
  },
  apartments: {
    kicker: "Планировки",
    title: "Форматы квартир",
    subtitle: "Варианты для любого образа жизни — от компактных 1+1 до просторных дуплексов 5+1",
    grossLabel: "брутто",
    netLabel: "нетто",
    fromLabel: "от",
    detailsLabel: "Планировка",
    closeLabel: "Свернуть",
    types: [
      {
        code: "1+1",
        name: "Квартира с американской кухней",
        gross: "56 м²",
        net: "50,75 м²",
        priceFrom: "149 000 €",
        desc: "Компактная и удобная планировка с ощущением свободного пространства.",
        details: [
          "Гостиная с американской кухней — 26,8 м²",
          "Спальня — 12,85 м²",
          "Ванная комната — 4,8 м²",
          "Балкон — 6,3 м²",
        ],
      },
      {
        code: "2+1",
        name: "Квартира с американской кухней",
        gross: "96,4 м²",
        net: "87,65 м²",
        priceFrom: "249 000 €",
        desc: "Просторная планировка с мастер-спальней и собственным санузлом.",
        details: [
          "Гостиная с кухней — 27,35 м²",
          "Мастер-спальня — 14,5 м² (санузел 4,1 м², балкон 3,2 м²)",
          "Вторая спальня — 11,4 м²",
          "Второй санузел — 5,35 м²",
          "Прихожая — 8,4 м²",
          "Просторный балкон — 13,35 м²",
        ],
      },
      {
        code: "2+1",
        name: "Квартира с отдельной кухней",
        gross: "112,2 м²",
        priceFrom: "279 000 €",
        desc: "Семейная планировка с отдельной кухней.",
        details: [
          "Отдельная кухня для семейного формата",
          "Нетто-площадь и размеры помещений будут добавлены после уточнения",
        ],
      },
      {
        code: "3+1",
        name: "Квартира с отдельной кухней",
        gross: "141,9 м²",
        net: "128,25 м²",
        priceFrom: "329 000 €",
        desc: "Полноценная семейная планировка с гардеробной и постирочной.",
        details: [
          "Гостиная — 25,5 м²",
          "Отдельная кухня — 12,85 м²",
          "Спальни — 13,9 м² и 12,4 м²",
          "Мастер-спальня — 18 м² (гардеробная 4,75 м², балкон 3,2 м²)",
          "Два санузла — 4 м² и 4,25 м²",
          "Постирочная — 3,2 м²",
          "Коридор — 11,9 м²",
          "Балкон — 14,3 м²",
        ],
      },
      {
        code: "2+1",
        badge: "Дуплекс",
        name: "Двухуровневый дуплекс",
        gross: "117,6 м²",
        net: "96,05 м²",
        priceFrom: "299 000 €",
        desc: "Два уровня с террасой — приватность и простор.",
        details: [
          "Первый уровень:",
          "Гостиная с кухней — 31,15 м²",
          "Санузел — 3,2 м²",
          "Балкон — 6,3 м²",
          "Коридор — 10,2 м²",
          "Второй уровень:",
          "Спальни — 14,8 м² и 16,4 м²",
          "Два санузла — 3,8 м² и 4,5 м²",
          "Балкон — 5,7 м²",
        ],
      },
      {
        code: "3+1",
        badge: "Дуплекс",
        name: "Двухуровневый дуплекс",
        gross: "173,9 м²",
        net: "151,35 м²",
        priceFrom: "399 000 €",
        desc: "Просторный дуплекс с двумя мастер-спальнями.",
        details: [
          "Первый уровень:",
          "Гостиная — 24,85 м²",
          "Отдельная кухня — 11,25 м²",
          "Спальня — 16,15 м² (санузел 3,15 м², балкон 3,2 м²)",
          "Общий санузел — 3 м²",
          "Балкон — 13,35 м²",
          "Коридор — 12,4 м²",
          "Второй уровень:",
          "Спальня — 24 м² (санузел 5 м², балкон 6,9 м²)",
          "Спальня — 19,9 м² (санузел 2,95 м²)",
          "Коридор — 5,25 м²",
        ],
      },
      {
        code: "5+1",
        badge: "Дуплекс",
        name: "Флагманский дуплекс",
        gross: "264,8 м²",
        net: "207,8 м²",
        priceFrom: "499 000 €",
        desc: "Самый престижный и просторный формат проекта.",
        details: [
          "Первый уровень:",
          "Гостиная — 36,1 м²",
          "Отдельная кухня — 13,45 м²",
          "Спальня — 13,15 м²",
          "Мастер-спальня — 17,3 м² (гардеробная 5,25 м², санузел 4,4 м², балкон 3,2 м²)",
          "Гостевой санузел — 3,7 м²",
          "Балкон — 14,3 м²",
          "Коридор — 17,65 м²",
          "Второй уровень:",
          "Мастер-спальня — 21,7 м² (гардеробная 5 м², санузел 4,95 м², балкон 7,7 м²)",
          "Спальня — 17 м² (санузел 3,1 м²)",
          "Доп. спальня (санузел 4,7 м², балкон 7,85 м²)",
          "Коридор — 7,3 м²",
        ],
      },
    ],
    note: "Все планировки продуманы с акцентом на функциональность, комфорт и увеличенные жилые пространства.",
  },
  amenities: {
    kicker: "Инфраструктура",
    title: "Социальная жизнь и удобства",
    subtitle: "Полностью оснащённый резиденс-комфорт",
    groups: [
      {
        icon: "pool",
        title: "Бассейн и зоны отдыха",
        items: ["Открытый бассейн — 98,25 м²", "Детский бассейн", "Зоны отдыха и загара"],
      },
      {
        icon: "wellness",
        title: "Wellness и SPA",
        items: ["Фитнес-зал — 72,8 м²", "Турецкий хамам", "Сауна", "SPA и комната отдыха"],
      },
      {
        icon: "sport",
        title: "Дети и спорт",
        items: ["Детская игровая — 46 м²", "Детская площадка — 81,3 м²", "Баскетбольная площадка — 128 м²"],
      },
      {
        icon: "comfort",
        title: "Ежедневный комфорт",
        items: ["Лобби и зоны ожидания", "Хобби-комната с настольным теннисом"],
      },
      {
        icon: "tech",
        title: "Техническая инфраструктура",
        items: ["Охраняемая закрытая территория", "Генератор", "Технические помещения", "Открытая парковка"],
      },
    ],
    note: "SES Mansion измеряет метры не числами, а комфортом жизни.",
  },
  gallery: {
    kicker: "Галерея",
    title: "Архитектура и интерьеры",
    subtitle: "Визуализации фасадов, инфраструктуры и дизайна квартир",
    tabs: {
      exterior: "Экстерьер",
      infrastructure: "Инфраструктура",
      apartments: "Дизайн квартир",
    },
  },
  payment: {
    kicker: "Оплата и сроки",
    title: "План оплаты и график",
    subtitle: "Доступные условия, прозрачный процесс",
    steps: [
      { step: "01", title: "25% первоначальный взнос", desc: "Комфортный старт покупки" },
      { step: "02", title: "Беспроцентная рассрочка", desc: "До 24 месяцев без процентов" },
      { step: "03", title: "Начало строительства", desc: "Ноябрь 2026 года" },
      { step: "04", title: "Плановая сдача", desc: "Ноябрь 2028 года" },
      { step: "05", title: "Условия аренды", desc: "Краткосрочная аренда правилами комплекса не допускается" },
    ],
    note: "Прозрачная схема оплаты и сильная локация делают проект привлекательным для долгосрочных инвестиций.",
  },
  campaign: {
    kicker: "Специальная акция",
    title: "План оплаты и таблица скидок",
    subtitle: "Специальное предложение от SES Construction",
    colHeaders: ["25% взнос + рассрочка 24 мес.", "50% взнос + рассрочка 18 мес.", "100% оплата"],
    rowLabels: ["1 квартира", "2 квартиры", "3 квартиры и более"],
    cells: [
      ["Стандартная цена", "Скидка 5%", "Скидка 10%"],
      ["Скидка 5%", "Скидка 10%", "Скидка 15%"],
      ["Скидка 10%", "Скидка 15%", "Индивидуальное предложение"],
    ],
    bonusTitle: "Специальное преимущество",
    bonus: "Для всех покупателей оформление TAPU и все расходы по регистрации права собственности оплачивает компания.",
  },
  prices: {
    kicker: "Цены",
    title: "Стоимость квартир",
    subtitle: "Стартовые цены по форматам",
    fromWord: "от",
    disclaimer: "Цены указаны в евро и являются стартовыми. Актуальную стоимость и наличие уточняйте у менеджера.",
  },
  location: {
    kicker: "Локация",
    title: "Центр Алании, район Клеопатры",
    lead: "Центральное расположение с пешей доступностью к морю и городской инфраструктуре.",
    features: [
      { title: "Центральная локация", desc: "Район Клеопатры, район Saray" },
      { title: "Всего 300 метров", desc: "До знаменитого пляжа Клеопатры" },
      { title: "Пешая доступность", desc: "Магазины, рестораны, набережная" },
      { title: "Городская среда", desc: "Туристический центр и вся инфраструктура рядом" },
    ],
    mapCta: "Открыть на карте",
    mapTitle: "SES Mansion на карте",
  },
  contact: {
    kicker: "Контакты",
    title: "Свяжитесь с нами",
    lead: "Оставьте заявку — пришлём детальный прайс-лист, планировки и подберём подходящие квартиры.",
    form: {
      name: "Ваше имя",
      phone: "Телефон",
      email: "E-mail",
      interest: "Интересующий формат",
      interestOptions: ["1+1", "2+1", "3+1", "Дуплекс 2+1", "Дуплекс 3+1", "Дуплекс 5+1", "Ещё не решил(а)"],
      message: "Комментарий",
      submit: "Отправить заявку",
      sending: "Отправляем…",
      success: "Спасибо! Мы свяжемся с вами в ближайшее время.",
      error: "Не удалось отправить. Напишите нам в WhatsApp.",
      consent: "Нажимая кнопку, вы соглашаетесь на обработку персональных данных.",
    },
    directTitle: "Или свяжитесь напрямую",
  },
  footer: {
    tagline: "И для жизни, и для инвестиций — SES Mansion. Центр Алании, 300 м до моря, бутик-формат.",
    quickLinks: "Навигация",
    contactsTitle: "Контакты",
    rights: "Все права защищены.",
    disclaimer:
      "Материалы носят информационный характер и не являются публичной офертой. Визуализации могут отличаться от финальной реализации.",
    developer: "Застройщик",
  },
};

const tr: Dict = {
  dir: "ltr",
  nav: {
    about: "Proje",
    apartments: "Daireler",
    amenities: "Olanaklar",
    gallery: "Galeri",
    payment: "Ödeme",
    location: "Konum",
    contact: "İletişim",
  },
  cta: {
    primary: "Fiyat listesi al",
    secondary: "Daireleri incele",
    whatsapp: "WhatsApp'tan yazın",
    call: "Arayın",
    priceList: "Fiyat ve planları isteyin",
  },
  hero: {
    brandTag: "SES CONSTRUCTION · ALANYA",
    title1: "SES",
    title2: "MANSION",
    subtitle: "Kleopatra'da modern yaşam",
    bullets: ["300 m denize", "Saray Mahallesi", "Sınırlı sayıda daire"],
    scroll: "Aşağı kaydırın",
  },
  stats: [
    { value: "300 m", label: "Kleopatra Plajı'na" },
    { value: "27", label: "satıştaki daire" },
    { value: "3.615 m²", label: "arsa alanı" },
    { value: "2", label: "blok" },
  ],
  about: {
    kicker: "Proje Hakkında",
    title: "Sınırlı arz, güçlü değer",
    lead: "Düşük yoğunluklu proje, seçkin yaşam",
    paragraphs: [
      "SES Mansion; Alanya şehir merkezindeki konumu, Kleopatra Plajı'na yürüme mesafesi ve zengin sosyal donatılarıyla bölgedeki en özel projelerden biridir.",
      "Marketler, restoranlar, sahil yürüyüş yolu, turistik merkez ve günlük yaşamın ihtiyaç duyduğu tüm olanaklar projeye birkaç dakika uzaklıktadır.",
    ],
    highlights: [
      { title: "2 bloklu proje", desc: "Düşünülmüş mimari ve dengeli yerleşim." },
      { title: "27 daire satışta", desc: "Sakin ve özel bir yaşam atmosferi." },
      { title: "3.615,99 m² arsa", desc: "Ferahlık hissi veren dengeli proje yerleşimi." },
      { title: "Sınırlı stok", desc: "Az sayıdaki daire, projeyi yatırım açısından değerli kılar." },
    ],
    note: "Merkezde, düşük yoğunluklu ve butik bir yaşam arayanlar için ideal.",
  },
  apartments: {
    kicker: "Daire Tipleri",
    title: "Her yaşam tarzına uygun seçenekler",
    subtitle: "Kompakt 1+1'lerden geniş 5+1 dublekslere kadar",
    grossLabel: "brüt",
    netLabel: "net",
    fromLabel: "başlangıç",
    detailsLabel: "Plan detayı",
    closeLabel: "Kapat",
    types: [
      {
        code: "1+1",
        name: "Amerikan mutfaklı",
        gross: "56 m²",
        net: "50,75 m²",
        priceFrom: "149.000 €",
        desc: "Kompakt ancak son derece kullanışlı bir yaşam alanı.",
        details: [
          "Salon + Amerikan mutfak — 26,8 m²",
          "Yatak odası — 12,85 m²",
          "Banyo — 4,8 m²",
          "Balkon — 6,3 m²",
        ],
      },
      {
        code: "2+1",
        name: "Amerikan mutfaklı",
        gross: "96,4 m²",
        net: "87,65 m²",
        priceFrom: "249.000 €",
        desc: "Ebeveyn banyolu geniş ve dengeli plan.",
        details: [
          "Salon + mutfak — 27,35 m²",
          "Ebeveyn odası — 14,5 m² (banyo 4,1 m², balkon 3,2 m²)",
          "Çocuk odası — 11,4 m²",
          "Ortak banyo — 5,35 m²",
          "Hol — 8,4 m²",
          "Geniş balkon — 13,35 m²",
        ],
      },
      {
        code: "2+1",
        name: "Ayrı mutfaklı",
        gross: "112,2 m²",
        priceFrom: "279.000 €",
        desc: "Ayrı mutfaklı aile yaşamına uygun planlama.",
        details: ["Ayrı mutfaklı aile konsepti", "Net alan ve oda ölçüleri daha sonra eklenecektir"],
      },
      {
        code: "3+1",
        name: "Ayrı mutfaklı",
        gross: "141,9 m²",
        net: "128,25 m²",
        priceFrom: "329.000 €",
        desc: "Giyinme odası ve çamaşır odalı tam aile konsepti.",
        details: [
          "Salon — 25,5 m²",
          "Mutfak — 12,85 m²",
          "Yatak odaları — 13,9 m² ve 12,4 m²",
          "Ebeveyn odası — 18 m² (giyinme 4,75 m², balkon 3,2 m²)",
          "İki banyo — 4 m² ve 4,25 m²",
          "Çamaşır odası — 3,2 m²",
          "Koridor — 11,9 m²",
          "Balkon — 14,3 m²",
        ],
      },
      {
        code: "2+1",
        badge: "Dubleks",
        name: "İki katlı dubleks",
        gross: "117,6 m²",
        net: "96,05 m²",
        priceFrom: "299.000 €",
        desc: "Teraslı, iki katlı ve mahremiyeti artıran kurgu.",
        details: [
          "Alt kat:",
          "Salon + mutfak — 31,15 m²",
          "Banyo — 3,2 m²",
          "Balkon — 6,3 m²",
          "Koridor — 10,2 m²",
          "Üst kat:",
          "Yatak odaları — 14,8 m² ve 16,4 m²",
          "İki banyo — 3,8 m² ve 4,5 m²",
          "Balkon — 5,7 m²",
        ],
      },
      {
        code: "3+1",
        badge: "Dubleks",
        name: "İki katlı dubleks",
        gross: "173,9 m²",
        net: "151,35 m²",
        priceFrom: "399.000 €",
        desc: "Geniş hacimler, üst düzey konfor.",
        details: [
          "Alt kat:",
          "Salon — 24,85 m²",
          "Ayrı mutfak — 11,25 m²",
          "Yatak odası — 16,15 m² (banyo 3,15 m², balkon 3,2 m²)",
          "Ortak banyo — 3 m²",
          "Balkon — 13,35 m²",
          "Koridor — 12,4 m²",
          "Üst kat:",
          "Yatak odası — 24 m² (banyo 5 m², balkon 6,9 m²)",
          "Yatak odası — 19,9 m² (banyo 2,95 m²)",
          "Koridor — 5,25 m²",
        ],
      },
      {
        code: "5+1",
        badge: "Dubleks",
        name: "Projenin en prestijli seçeneği",
        gross: "264,8 m²",
        net: "207,8 m²",
        priceFrom: "499.000 €",
        desc: "Projenin en geniş ve en prestijli formatı.",
        details: [
          "Alt kat:",
          "Salon — 36,1 m²",
          "Ayrı mutfak — 13,45 m²",
          "Yatak odası — 13,15 m²",
          "Ebeveyn odası — 17,3 m² (giyinme 5,25 m², banyo 4,4 m², balkon 3,2 m²)",
          "Misafir WC — 3,7 m²",
          "Balkon — 14,3 m²",
          "Koridor — 17,65 m²",
          "Üst kat:",
          "Ebeveyn odası — 21,7 m² (giyinme 5 m², banyo 4,95 m², balkon 7,7 m²)",
          "Yatak odası — 17 m² (banyo 3,1 m²)",
          "Ek yatak odası (banyo 4,7 m², balkon 7,85 m²)",
          "Koridor — 7,3 m²",
        ],
      },
    ],
    note: "Tüm planlamalar fonksiyonellik, ferahlık ve yaşam konforu ön planda tutularak tasarlanmıştır.",
  },
  amenities: {
    kicker: "Sosyal Donatılar",
    title: "Sosyal yaşam ve olanaklar",
    subtitle: "Tam donanımlı rezidans konforu",
    groups: [
      {
        icon: "pool",
        title: "Havuz ve dinlenme",
        items: ["Açık yüzme havuzu — 98,25 m²", "Çocuk havuzu", "Güneşlenme ve dinlenme alanları"],
      },
      {
        icon: "wellness",
        title: "Wellness ve SPA",
        items: ["Fitness salonu — 72,8 m²", "Türk hamamı", "Sauna", "SPA ve dinlenme odası"],
      },
      {
        icon: "sport",
        title: "Çocuk ve spor",
        items: ["Çocuk oyun odası — 46 m²", "Açık oyun alanı — 81,3 m²", "Basketbol sahası — 128 m²"],
      },
      {
        icon: "comfort",
        title: "Günlük konfor",
        items: ["Lobi ve bekleme alanları", "Masa tenisli hobi odası"],
      },
      {
        icon: "tech",
        title: "Teknik altyapı",
        items: ["Güvenlikli ve kapalı site", "Jeneratör", "Teknik alanlar", "Açık otopark"],
      },
    ],
    note: "SES Mansion metrekareyi yalnızca sayı olarak değil; yaşam konforu olarak sunar.",
  },
  gallery: {
    kicker: "Galeri",
    title: "Mimari ve iç mekânlar",
    subtitle: "Cephe, sosyal donatılar ve daire tasarımı görselleştirmeleri",
    tabs: {
      exterior: "Dış Mekan Render",
      infrastructure: "Sosyal Alanlar",
      apartments: "İç Mekan Render",
    },
  },
  payment: {
    kicker: "Ödeme ve Takvim",
    title: "Ödeme planı ve takvim",
    subtitle: "Ulaşılabilir koşullar, net süreç",
    steps: [
      { step: "01", title: "%25 peşinat", desc: "Rahat bir başlangıç" },
      { step: "02", title: "Faizsiz taksit", desc: "24 aya kadar faizsiz" },
      { step: "03", title: "İnşaat başlangıcı", desc: "Kasım 2026" },
      { step: "04", title: "Planlanan teslim", desc: "Kasım 2028" },
      { step: "05", title: "Kiralama koşulu", desc: "Site kuralları gereği kısa dönem kiralamaya izin verilmez" },
    ],
    note: "Şeffaf ödeme yapısı ve güçlü lokasyon, projeyi uzun vadeli değerlendirme için öne çıkarır.",
  },
  campaign: {
    kicker: "Özel Satış Kampanyası",
    title: "Ödeme planı ve indirim tablosu",
    subtitle: "SES Construction'dan özel fırsat",
    colHeaders: ["%25 peşinat + 24 ay taksit", "%50 peşinat + 18 ay taksit", "%100 peşin ödeme"],
    rowLabels: ["1 Daire", "2 Daire", "3 ve Üzeri Daire"],
    cells: [
      ["Standart fiyat", "%5 indirim", "%10 indirim"],
      ["%5 indirim", "%10 indirim", "%15 indirim"],
      ["%10 indirim", "%15 indirim", "Yönetim onaylı özel teklif"],
    ],
    bonusTitle: "Özel avantaj",
    bonus: "Tüm alıcılara TAPU işlemleri ve TAPU masrafları ücretsiz olarak sunulacaktır.",
  },
  prices: {
    kicker: "Fiyatlar",
    title: "Daire fiyatları",
    subtitle: "Tiplere göre başlangıç fiyatları",
    fromWord: "başlangıç",
    disclaimer: "Fiyatlar euro cinsinden ve başlangıç fiyatıdır. Güncel fiyat ve müsaitlik için lütfen bize ulaşın.",
  },
  location: {
    kicker: "Konum",
    title: "Alanya merkez, Kleopatra bölgesi",
    lead: "Denize ve şehir olanaklarına yürüme mesafesinde merkezi konum.",
    features: [
      { title: "Merkezi konum", desc: "Kleopatra bölgesi, Saray Mahallesi" },
      { title: "Yalnızca 300 metre", desc: "Ünlü Kleopatra Plajı'na" },
      { title: "Yürüme mesafesi", desc: "Marketler, restoranlar, sahil" },
      { title: "Şehir dokusu", desc: "Turistik merkez ve tüm altyapı yakında" },
    ],
    mapCta: "Haritada aç",
    mapTitle: "SES Mansion haritada",
  },
  contact: {
    kicker: "İletişim",
    title: "Bizimle iletişime geçin",
    lead: "Formu doldurun — detaylı fiyat listesi, planlar ve size uygun daireleri paylaşalım.",
    form: {
      name: "Adınız",
      phone: "Telefon",
      email: "E-posta",
      interest: "İlgilendiğiniz tip",
      interestOptions: ["1+1", "2+1", "3+1", "Dubleks 2+1", "Dubleks 3+1", "Dubleks 5+1", "Henüz karar vermedim"],
      message: "Mesajınız",
      submit: "Talebi gönder",
      sending: "Gönderiliyor…",
      success: "Teşekkürler! En kısa sürede sizinle iletişime geçeceğiz.",
      error: "Gönderilemedi. Lütfen WhatsApp'tan yazın.",
      consent: "Butona tıklayarak kişisel verilerin işlenmesini kabul edersiniz.",
    },
    directTitle: "Veya doğrudan ulaşın",
  },
  footer: {
    tagline: "Hem yaşam hem yatırım için SES Mansion. Alanya merkez, denize 300 m, butik konsept.",
    quickLinks: "Menü",
    contactsTitle: "İletişim",
    rights: "Tüm hakları saklıdır.",
    disclaimer:
      "İçerikler bilgilendirme amaçlıdır ve bağlayıcı teklif niteliği taşımaz. Görseller nihai uygulamadan farklılık gösterebilir.",
    developer: "Müteahhit",
  },
};

const en: Dict = {
  dir: "ltr",
  nav: {
    about: "Project",
    apartments: "Apartments",
    amenities: "Amenities",
    gallery: "Gallery",
    payment: "Payment",
    location: "Location",
    contact: "Contact",
  },
  cta: {
    primary: "Get price list",
    secondary: "View apartments",
    whatsapp: "Message on WhatsApp",
    call: "Call us",
    priceList: "Request prices & plans",
  },
  hero: {
    brandTag: "SES CONSTRUCTION · ALANYA",
    title1: "SES",
    title2: "MANSION",
    subtitle: "Modern living in the Cleopatra district",
    bullets: ["300 m to the sea", "Saray neighborhood", "Limited number of apartments"],
    scroll: "Scroll down",
  },
  stats: [
    { value: "300 m", label: "to Cleopatra Beach" },
    { value: "27", label: "apartments for sale" },
    { value: "3,615 m²", label: "land area" },
    { value: "2", label: "residential blocks" },
  ],
  about: {
    kicker: "About the project",
    title: "Limited supply, strong value",
    lead: "A low-density project for an exclusive lifestyle",
    paragraphs: [
      "SES Mansion combines a prime central location, walking distance to the famous Cleopatra Beach and a full range of premium amenities — a rare opportunity in one of Alanya's most desirable neighborhoods.",
      "Shops, restaurants, the beachfront promenade, the city center and all essential urban infrastructure are just a few minutes' walk away.",
    ],
    highlights: [
      { title: "Two residential blocks", desc: "Thoughtful architecture and a balanced layout." },
      { title: "27 apartments for sale", desc: "An intimate, private atmosphere." },
      { title: "3,615.99 m² of land", desc: "A balanced layout with a genuine sense of space." },
      { title: "Limited stock", desc: "A small number of apartments increases investment value." },
    ],
    note: "Ideal for those seeking a boutique, low-density lifestyle in the heart of Alanya.",
  },
  apartments: {
    kicker: "Apartment types",
    title: "Options for every lifestyle",
    subtitle: "From compact 1+1 apartments to spacious 5+1 duplexes",
    grossLabel: "gross",
    netLabel: "net",
    fromLabel: "from",
    detailsLabel: "Floor plan",
    closeLabel: "Close",
    types: [
      {
        code: "1+1",
        name: "Open-plan kitchen",
        gross: "56 m²",
        net: "50.75 m²",
        priceFrom: "€149,000",
        desc: "A practical layout offering a bright and comfortable living environment.",
        details: [
          "Living room with open-plan kitchen — 26.8 m²",
          "Bedroom — 12.85 m²",
          "Bathroom — 4.8 m²",
          "Balcony — 6.3 m²",
        ],
      },
      {
        code: "2+1",
        name: "Open-plan kitchen",
        gross: "96.4 m²",
        net: "87.65 m²",
        priceFrom: "€249,000",
        desc: "Spacious layout with a master bedroom and en-suite.",
        details: [
          "Living room & kitchen — 27.35 m²",
          "Master bedroom — 14.5 m² (en-suite 4.1 m², balcony 3.2 m²)",
          "Second bedroom — 11.4 m²",
          "Shared bathroom — 5.35 m²",
          "Entrance hall — 8.4 m²",
          "Large balcony — 13.35 m²",
        ],
      },
      {
        code: "2+1",
        name: "Separate kitchen",
        gross: "112.2 m²",
        priceFrom: "€279,000",
        desc: "A family-oriented layout with a separate kitchen.",
        details: ["Family layout with a separate kitchen", "Net area and room dimensions will be added later"],
      },
      {
        code: "3+1",
        name: "Separate kitchen",
        gross: "141.9 m²",
        net: "128.25 m²",
        priceFrom: "€329,000",
        desc: "A full family layout with walk-in wardrobe and laundry room.",
        details: [
          "Living room — 25.5 m²",
          "Separate kitchen — 12.85 m²",
          "Bedrooms — 13.9 m² and 12.4 m²",
          "Master bedroom — 18 m² (wardrobe 4.75 m², balcony 3.2 m²)",
          "Two bathrooms — 4 m² and 4.25 m²",
          "Laundry room — 3.2 m²",
          "Hallway — 11.9 m²",
          "Balcony — 14.3 m²",
        ],
      },
      {
        code: "2+1",
        badge: "Duplex",
        name: "Two-level duplex",
        gross: "117.6 m²",
        net: "96.05 m²",
        priceFrom: "€299,000",
        desc: "Two levels with a terrace — privacy and space.",
        details: [
          "Ground floor:",
          "Living room with kitchen — 31.15 m²",
          "Bathroom — 3.2 m²",
          "Balcony — 6.3 m²",
          "Hallway — 10.2 m²",
          "Upper floor:",
          "Bedrooms — 14.8 m² and 16.4 m²",
          "Two bathrooms — 3.8 m² and 4.5 m²",
          "Balcony — 5.7 m²",
        ],
      },
      {
        code: "3+1",
        badge: "Duplex",
        name: "Two-level duplex",
        gross: "173.9 m²",
        net: "151.35 m²",
        priceFrom: "€399,000",
        desc: "A spacious duplex with two master bedrooms.",
        details: [
          "Ground floor:",
          "Living room — 24.85 m²",
          "Separate kitchen — 11.25 m²",
          "Bedroom — 16.15 m² (en-suite 3.15 m², balcony 3.2 m²)",
          "Guest bathroom — 3 m²",
          "Balcony — 13.35 m²",
          "Hallway — 12.4 m²",
          "Upper floor:",
          "Bedroom — 24 m² (en-suite 5 m², balcony 6.9 m²)",
          "Bedroom — 19.9 m² (en-suite 2.95 m²)",
          "Hallway — 5.25 m²",
        ],
      },
      {
        code: "5+1",
        badge: "Duplex",
        name: "Flagship duplex",
        gross: "264.8 m²",
        net: "207.8 m²",
        priceFrom: "€499,000",
        desc: "The project's most prestigious and spacious format.",
        details: [
          "Ground floor:",
          "Living room — 36.1 m²",
          "Separate kitchen — 13.45 m²",
          "Bedroom — 13.15 m²",
          "Master bedroom — 17.3 m² (wardrobe 5.25 m², en-suite 4.4 m², balcony 3.2 m²)",
          "Guest WC — 3.7 m²",
          "Balcony — 14.3 m²",
          "Hallway — 17.65 m²",
          "Upper floor:",
          "Master bedroom — 21.7 m² (wardrobe 5 m², en-suite 4.95 m², balcony 7.7 m²)",
          "Bedroom — 17 m² (en-suite 3.1 m²)",
          "Additional bedroom (en-suite 4.7 m², balcony 7.85 m²)",
          "Hallway — 7.3 m²",
        ],
      },
    ],
    note: "Every layout has been carefully designed to maximize functionality, comfort and living space.",
  },
  amenities: {
    kicker: "Facilities",
    title: "Social life and amenities",
    subtitle: "Fully-equipped residence comfort",
    groups: [
      {
        icon: "pool",
        title: "Pool & relaxation",
        items: ["Outdoor swimming pool — 98.25 m²", "Children's pool", "Sunbathing & relaxation areas"],
      },
      {
        icon: "wellness",
        title: "Wellness & SPA",
        items: ["Fitness center — 72.8 m²", "Turkish hammam", "Sauna", "SPA & relaxation room"],
      },
      {
        icon: "sport",
        title: "Kids & sport",
        items: ["Indoor playroom — 46 m²", "Outdoor playground — 81.3 m²", "Basketball court — 128 m²"],
      },
      {
        icon: "comfort",
        title: "Everyday comfort",
        items: ["Lobby & lounge areas", "Hobby room with table tennis"],
      },
      {
        icon: "tech",
        title: "Technical infrastructure",
        items: ["Gated community with 24/7 security", "Backup generator", "Technical service areas", "Outdoor parking"],
      },
    ],
    note: "SES Mansion measures square meters not as numbers, but as living comfort.",
  },
  gallery: {
    kicker: "Gallery",
    title: "Architecture and interiors",
    subtitle: "Visualizations of the facades, amenities and apartment design",
    tabs: {
      exterior: "Exterior",
      infrastructure: "Infrastructure",
      apartments: "Apartment Design",
    },
  },
  payment: {
    kicker: "Payment & schedule",
    title: "Payment plan and schedule",
    subtitle: "Accessible terms, a clear process",
    steps: [
      { step: "01", title: "25% down payment", desc: "A comfortable start" },
      { step: "02", title: "Interest-free installments", desc: "Up to 24 months, 0% interest" },
      { step: "03", title: "Construction start", desc: "November 2026" },
      { step: "04", title: "Planned handover", desc: "November 2028" },
      { step: "05", title: "Rental policy", desc: "Short-term rentals are not permitted under community rules" },
    ],
    note: "A transparent payment structure and strong location make the project stand out for long-term investment.",
  },
  campaign: {
    kicker: "Special sales campaign",
    title: "Payment plan & discount table",
    subtitle: "A special advantage from SES Construction",
    colHeaders: ["25% down + 24-month plan", "50% down + 18-month plan", "100% cash payment"],
    rowLabels: ["1 apartment", "2 apartments", "3 or more apartments"],
    cells: [
      ["Standard price", "5% discount", "10% discount"],
      ["5% discount", "10% discount", "15% discount"],
      ["10% discount", "15% discount", "Special offer, subject to approval"],
    ],
    bonusTitle: "Special advantage",
    bonus: "Title deed (TAPU) processing and all title deed fees are provided free of charge for all buyers.",
  },
  prices: {
    kicker: "Prices",
    title: "Apartment prices",
    subtitle: "Starting prices by type",
    fromWord: "from",
    disclaimer: "Prices are in euros and are starting prices. Please contact us for current pricing and availability.",
  },
  location: {
    kicker: "Location",
    title: "Central Alanya, Cleopatra district",
    lead: "A central location within walking distance of the sea and city amenities.",
    features: [
      { title: "Central location", desc: "Cleopatra district, Saray neighborhood" },
      { title: "Just 300 meters", desc: "To the famous Cleopatra Beach" },
      { title: "Walking distance", desc: "Shops, restaurants, the promenade" },
      { title: "Urban lifestyle", desc: "City center and all infrastructure nearby" },
    ],
    mapCta: "Open in maps",
    mapTitle: "SES Mansion on the map",
  },
  contact: {
    kicker: "Contact",
    title: "Get in touch",
    lead: "Leave a request — we'll send a detailed price list, floor plans and help you find the right apartment.",
    form: {
      name: "Your name",
      phone: "Phone",
      email: "E-mail",
      interest: "Preferred type",
      interestOptions: ["1+1", "2+1", "3+1", "Duplex 2+1", "Duplex 3+1", "Duplex 5+1", "Not sure yet"],
      message: "Message",
      submit: "Send request",
      sending: "Sending…",
      success: "Thank you! We'll get back to you shortly.",
      error: "Could not send. Please message us on WhatsApp.",
      consent: "By clicking the button you agree to the processing of your personal data.",
    },
    directTitle: "Or reach us directly",
  },
  footer: {
    tagline: "For living and for investment — SES Mansion. Central Alanya, 300 m to the sea, boutique concept.",
    quickLinks: "Navigation",
    contactsTitle: "Contact",
    rights: "All rights reserved.",
    disclaimer:
      "Materials are for informational purposes only and do not constitute a public offer. Visualizations may differ from the final build.",
    developer: "Developer",
  },
};

export const content: Record<Lang, Dict> = { ru, tr, en };

/** Shared, non-localized contact details. Replace with the real ones before launch. */
export const CONTACT = {
  phoneDisplay: "+90 538 011 64 45",
  phoneHref: "905380116445",
  whatsappHref: "905380116445",
  email: "info@sesconstruction.com",
  mapUrl: "https://maps.app.goo.gl/9CCVgAzibqKCn6L3A",
  mapEmbed: "https://maps.google.com/maps?q=36.559414,31.968617&z=16&output=embed",
  instagram: "https://instagram.com/sesconstruction",
  brand: "SES Construction",
};
