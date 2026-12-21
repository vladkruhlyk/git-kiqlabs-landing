import type { Lang } from "../config";

export const CONTACTS = {
  ru: {
    metaTitle: "Контакты KIQ Labs Global — запросить оптовый прайс",
    metaDescription:
      "Свяжитесь с KIQ Labs Global: оптовый прайс на витамины, БАДы и спортпит за 1 рабочий день. Телефон +1 (312) 681-7103, info@kiqlabs.global. Офисы в Чикаго, Варшаве и Дубае.",
    kicker: "Контакты",
    title: "Запросите оптовый прайс",
    lead: "Заполните форму — менеджер по вашему региону свяжется в течение 2 часов в рабочее время и пришлёт прайс за 1 рабочий день.",
    phone: "Телефон",
    email: "Email",
    offices: "Офисы",
    officeList: ["Чикаго, США", "Варшава, Польша", "Дубай, ОАЭ"],
    warehouses: "Склады",
    warehouseList: "США и ЕС",
    formTitle: "Заявка на прайс",
  },
  en: {
    metaTitle: "Contact KIQ Labs Global — request a wholesale price list",
    metaDescription:
      "Contact KIQ Labs Global: a wholesale price list for vitamins, supplements and sports nutrition in 1 business day. Phone +1 (312) 681-7103, info@kiqlabs.global. Offices in Chicago, Warsaw and Dubai.",
    kicker: "Contacts",
    title: "Request a wholesale price list",
    lead: "Fill in the form — a manager for your region will reply within 2 business hours and send a price list in 1 business day.",
    phone: "Phone",
    email: "Email",
    offices: "Offices",
    officeList: ["Chicago, USA", "Warsaw, Poland", "Dubai, UAE"],
    warehouses: "Warehouses",
    warehouseList: "US and EU",
    formTitle: "Price list request",
  },
} satisfies Record<Lang, unknown>;

export const BRANDS_INDEX = {
  ru: {
    metaTitle: "Бренды витаминов и спортпита оптом: NOW Foods, Solgar, Optimum Nutrition",
    metaDescription:
      "Бренды в портфеле KIQ Labs Global: NOW Foods, Solgar, Optimum Nutrition, Life Extension, Pure Encapsulations, Swanson, BSN, Dymatize, Myprotein, OstroVit и другие — оптом от производителей.",
    kicker: "Бренды",
    title: "Бренды в портфеле",
    lead: "29+ брендов витаминов, БАДов и спортивного питания из США и Европы по прямым контрактам с производителями. Ниже — основные; полный список — в прайсе.",
    more: "И ещё 19+ брендов — пришлём полный список вместе с прайсом.",
    wholesaleTitle: (name: string) => `Как закупить ${name} оптом`,
    wholesale: [
      { title: "Минимальный заказ", body: "$5 000 на бренд — позиции внутри бренда можно сочетать." },
      { title: "Прайс", body: "Цены по вашему списку SKU за 1 рабочий день." },
      { title: "Отгрузка", body: "14–28 дней с момента оплаты, со складов в США и ЕС." },
    ],
    facts: { country: "Страна", hq: "Штаб-квартира", founded: "Основан", parent: "Владелец", website: "Сайт бренда" },
    categories: "Категории",
    about: (name: string) => `О бренде ${name}`,
    otherBrands: "Другие бренды",
    cta: (name: string) => `Получить прайс на ${name}`,
  },
  en: {
    metaTitle: "Wholesale vitamin and sports nutrition brands: NOW Foods, Solgar, Optimum Nutrition",
    metaDescription:
      "Brands in the KIQ Labs Global portfolio: NOW Foods, Solgar, Optimum Nutrition, Life Extension, Pure Encapsulations, Swanson, BSN, Dymatize, Myprotein, OstroVit and more — wholesale from manufacturers.",
    kicker: "Brands",
    title: "Brands in our portfolio",
    lead: "29+ vitamin, supplement and sports nutrition brands from the US and Europe under direct manufacturer contracts. The main ones are below; the full list comes with the price list.",
    more: "And 19+ more brands — we'll send the full list with the price list.",
    wholesaleTitle: (name: string) => `How to buy ${name} wholesale`,
    wholesale: [
      { title: "Minimum order", body: "$5,000 per brand — combine items within the brand." },
      { title: "Price list", body: "Prices for your SKU list in 1 business day." },
      { title: "Shipping", body: "14–28 days from payment, from our US and EU warehouses." },
    ],
    facts: { country: "Country", hq: "Headquarters", founded: "Founded", parent: "Owner", website: "Brand website" },
    categories: "Categories",
    about: (name: string) => `About ${name}`,
    otherBrands: "Other brands",
    cta: (name: string) => `Get ${name} prices`,
  },
};

export const INSIGHTS_INDEX = {
  ru: {
    metaTitle: "Статьи для закупщиков: импорт, регистрация и закупка БАДов",
    metaDescription:
      "Практические статьи для закупщиков витаминов и спортпита: как ввезти БАДы в Казахстан и Узбекистан, СГР в ЕАЭС, регистрация в ОАЭ, выбор поставщика и расчёт себестоимости.",
    kicker: "Статьи",
    title: "Статьи для закупщиков",
    lead: "Как ввезти и зарегистрировать БАДы, как выбрать поставщика и посчитать себестоимость импорта — коротко и по делу.",
    categories: { import: "Ввоз и регистрация", sourcing: "Выбор поставщика", products: "Продукты и бренды", sales: "Продажи и маркетплейсы", economics: "Экономика импорта" },
    ruOnly: "",
  },
  en: {
    metaTitle: "Insights for buyers: importing and sourcing supplements",
    metaDescription:
      "Practical articles for buyers of vitamins and sports nutrition: importing supplements into Kazakhstan and Uzbekistan, EAEU registration, UAE registration, choosing a supplier and landed cost.",
    kicker: "Insights",
    title: "Insights for buyers",
    lead: "How to import and register supplements, choose a supplier and calculate landed cost.",
    categories: { import: "Import & registration", sourcing: "Sourcing", products: "Products & brands", sales: "Sales & marketplaces", economics: "Import economics" },
    ruOnly: "In Russian",
  },
};

export const PRIVACY = {
  ru: {
    metaTitle: "Политика конфиденциальности",
    metaDescription: "Как KIQ Labs Global обрабатывает данные, которые вы оставляете в формах на сайте.",
    title: "Политика конфиденциальности",
    updated: "Редакция от 21 декабря 2026 года",
    sections: [
      { h: "Кто обрабатывает данные", p: ["Сайт kiqlabs.global принадлежит KIQ Labs Global (далее — «мы»). По вопросам обработки данных пишите на info@kiqlabs.global."] },
      {
        h: "Какие данные мы получаем",
        p: [
          "Данные, которые вы сами указываете в формах: название компании, имя, рабочий email, телефон, страна поставки, тип бизнеса, объём закупки, комментарий, выбранное время звонка.",
          "Технические данные визита: адрес страницы, источник перехода и UTM-метки, IP-адрес и сведения о браузере, а также идентификаторы рекламных файлов cookie Meta (_fbp, _fbc), если вы перешли с рекламы.",
        ],
      },
      {
        h: "Зачем мы их используем",
        p: [
          "Чтобы ответить на заявку, подготовить прайс и коммерческое предложение и связаться с вами по поводу поставки.",
          "Чтобы понимать, какие рекламные кампании и страницы приводят заявки, и улучшать сайт.",
        ],
      },
      {
        h: "Кому мы их передаём",
        p: [
          "Заявки попадают в нашу CRM-систему (KeyCRM), в рабочую таблицу Google и в рабочий чат менеджеров в Telegram. Сайт размещён на платформе Vercel.",
          "На сайте работает пиксель Meta (Facebook) — он сообщает Meta о просмотрах страниц и отправке заявок, чтобы измерять эффективность рекламы.",
          "Мы не продаём данные и не передаём их третьим лицам для их собственного маркетинга.",
        ],
      },
      {
        h: "Cookie и хранилище браузера",
        p: [
          "Пиксель Meta использует файлы cookie. UTM-метки визита мы сохраняем в sessionStorage браузера до конца сессии, чтобы приложить их к заявке. Отключить cookie можно в настройках браузера.",
        ],
      },
      {
        h: "Сколько храним",
        p: ["Данные заявок храним, пока это нужно для переговоров и деловых отношений, либо столько, сколько требует закон."],
      },
      {
        h: "Ваши права",
        p: ["Вы можете запросить доступ к своим данным, их исправление или удаление — напишите на info@kiqlabs.global, ответим в разумный срок."],
      },
    ],
  },
  en: {
    metaTitle: "Privacy policy",
    metaDescription: "How KIQ Labs Global processes the data you submit through forms on this website.",
    title: "Privacy policy",
    updated: "Last updated: 21 December 2026",
    sections: [
      { h: "Who processes the data", p: ["The kiqlabs.global website is operated by KIQ Labs Global (“we”). For data questions, email info@kiqlabs.global."] },
      {
        h: "What data we receive",
        p: [
          "Data you enter in forms: company name, name, work email, phone, destination country, business type, purchase volume, comment and chosen call time.",
          "Technical visit data: page address, referral source and UTM tags, IP address and browser details, and Meta advertising cookie identifiers (_fbp, _fbc) if you came from an ad.",
        ],
      },
      {
        h: "Why we use it",
        p: [
          "To answer your request, prepare a price list and a commercial offer, and contact you about supply.",
          "To understand which campaigns and pages bring requests, and to improve the website.",
        ],
      },
      {
        h: "Who we share it with",
        p: [
          "Requests go to our CRM (KeyCRM), a Google Sheets workbook and our managers' Telegram work chat. The website is hosted on Vercel.",
          "The Meta (Facebook) pixel runs on the website and reports page views and form submissions to Meta to measure advertising.",
          "We don't sell data or share it with third parties for their own marketing.",
        ],
      },
      {
        h: "Cookies and browser storage",
        p: [
          "The Meta pixel uses cookies. We keep visit UTM tags in the browser's sessionStorage until the session ends so we can attach them to your request. You can disable cookies in your browser settings.",
        ],
      },
      { h: "Retention", p: ["We keep request data for as long as needed for negotiations and business relations, or as long as the law requires."] },
      { h: "Your rights", p: ["You can ask to access, correct or delete your data — email info@kiqlabs.global and we'll respond within a reasonable time."] },
    ],
  },
} satisfies Record<Lang, unknown>;
