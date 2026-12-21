import type { Lang } from "../config";
import type { TopicPage } from "./types";

const RU: TopicPage[] = [
  {
    slug: "wholesale",
    icon: "boxes",
    name: "Оптовые поставки",
    short: "29+ брендов из США и ЕС напрямую с фабрик — от первой партии до регулярной загрузки.",
    metaTitle: "Оптовые поставки витаминов, БАДов и спортивного питания из США и ЕС",
    metaDescription:
      "Поставки витаминов, БАДов и спортпита 29+ брендов напрямую от производителей США и Европы. Прайс за 1 день, отгрузка 14–28 дней, минимальный заказ $5 000 на бренд.",
    kicker: "Услуги · Опт",
    title: "Оптовые поставки витаминов, БАДов и спортивного питания",
    lead: "Поставляем продукцию брендов из США и Европы со складов в США и ЕС. Работаем по прямым контрактам с производителями — без трейдеров в цепочке, поэтому цена до −35% к закупке через посредников.",
    highlights: ["Прайс под ваш SKU-лист за 1 рабочий день", "Отгрузка 14–28 дней с момента оплаты", "От $5 000 на один бренд"],
    sections: [
      {
        title: "Что поставляем",
        intro: "Ассортимент собираем под ваш канал продаж: от аптечной полки до маркетплейса.",
        points: [
          { icon: "pill", title: "Витамины и минералы", body: "Витамин D3, магний, цинк, витамин C, комплексы. Бренды: NOW Foods, Solgar, Swanson, Life Extension." },
          { icon: "layers", title: "Клинические БАДы", body: "Пробиотики, омега-3, коэнзим Q10, специализированные формулы. Бренды: Pure Encapsulations, Life Extension, Solgar." },
          { icon: "chart", title: "Спортивное питание", body: "Протеин, аминокислоты, креатин, предтренировочные комплексы. Бренды: Optimum Nutrition, Dymatize, BSN, Myprotein, OstroVit." },
        ],
      },
      {
        title: "Условия работы",
        points: [
          { icon: "tag", title: "Цена", body: "Прямой контракт с фабрикой — до −35% к закупке через трейдеров. Прайс в USD." },
          { icon: "receipt", title: "Минимальный заказ", body: "$5 000 на один бренд. Можно начать с одного бренда и расширять ассортимент." },
          { icon: "clock", title: "Сроки", body: "Прайс — за 1 рабочий день. Отгрузка — 14–28 дней с момента оплаты." },
          { icon: "globe", title: "Оплата", body: "В долларах США, а также в тенге и сумах по договорённости." },
        ],
      },
      {
        title: "Как проходит поставка",
        points: [
          { title: "1. Заявка", body: "Список SKU или категорий, объём и страна поставки." },
          { title: "2. Прайс за 1 рабочий день", body: "Цены по вашим позициям и расчёт логистики." },
          { title: "3. Заказ", body: "Фиксируем цены, объём и сроки отгрузки." },
          { title: "4. Отгрузка 14–28 дней", body: "С момента оплаты, со складов в США и ЕС." },
        ],
      },
    ],
    articles: ["direct-contract-vs-trader", "landed-cost-supplements", "choose-wholesale-supplier"],
    faq: [
      { q: "Какой минимальный заказ?", a: "$5 000 на один бренд. Внутри бренда позиции можно сочетать." },
      { q: "Можно ли получить прайс без заявки на весь ассортимент?", a: "Да. Пришлите список SKU или категорий, которые вам интересны, — подготовим прайс по ним за 1 рабочий день." },
      { q: "Откуда идёт отгрузка?", a: "Со складов в США и ЕС. Срок — 14–28 дней с момента оплаты." },
    ],
  },
  {
    slug: "brand-representation",
    icon: "badge",
    name: "Представительство брендов",
    short: "Для производителей из США и ЕС: развиваем бренд на рынках Центральной Азии, Кавказа и ОАЭ.",
    metaTitle: "Представительство брендов БАДов и спортпита в Центральной Азии и ОАЭ",
    metaDescription:
      "Представляем бренды витаминов, БАДов и спортивного питания из США и Европы в Казахстане, Узбекистане, на Кавказе, в Монголии и ОАЭ: оптовые партнёры, ассортимент, поставки.",
    kicker: "Услуги · Для брендов",
    title: "Представительство брендов в Центральной Азии, на Кавказе и в ОАЭ",
    lead: "Помогаем производителям витаминов, БАДов и спортивного питания из США и Европы выйти на рынки девяти стран: находим оптовых партнёров, планируем ассортимент под спрос и сопровождаем поставки.",
    highlights: ["9 стран в фокусе", "Дистрибьюторы, аптечные сети, маркетплейсы", "Склады в США и ЕС"],
    sections: [
      {
        title: "Что получает бренд",
        points: [
          { icon: "globe", title: "Выход на новые рынки", body: "Казахстан, Узбекистан, Таджикистан, Кыргызстан, Азербайджан, Грузия, Армения, Монголия и ОАЭ." },
          { icon: "handshake", title: "Оптовые партнёры", body: "Работаем с дистрибьюторами, аптечными сетями, интернет-магазинами и селлерами маркетплейсов." },
          { icon: "layers", title: "Ассортимент под рынок", body: "Подбираем позиции под спрос и канал продаж каждой страны, а не везём весь каталог." },
          { icon: "route", title: "Логистика", body: "Поставки со складов в США и ЕС партнёрам в регионе, сроки — 14–28 дней с момента оплаты." },
        ],
      },
      {
        title: "Кому подходит",
        points: [
          { title: "Производителям из США и ЕС", body: "Брендам витаминов, БАДов и спортивного питания, которые хотят продавать в Центральной Азии, на Кавказе, в Монголии и ОАЭ." },
          { title: "Брендам без своей команды в регионе", body: "Когда нужен партнёр, который знает местные каналы продаж и работает с оптовыми покупателями." },
        ],
      },
    ],
    articles: ["import-supplements-kazakhstan", "supplement-registration-uae"],
    faq: [
      { q: "С какими брендами вы уже работаете?", a: "В портфеле 29+ брендов, среди них NOW Foods, Solgar, Optimum Nutrition, Life Extension, Pure Encapsulations, Swanson, BSN, Dymatize, Myprotein и OstroVit." },
      { q: "В каких странах вы представляете бренды?", a: "В Казахстане, Узбекистане, Таджикистане, Кыргызстане, Азербайджане, Грузии, Армении, Монголии и ОАЭ." },
      { q: "Как начать сотрудничество?", a: "Напишите нам через форму на странице контактов: расскажите о бренде и рынках, которые интересны, — менеджер свяжется с вами." },
    ],
  },
  {
    slug: "market-entry",
    icon: "compass",
    name: "Выход на новый рынок",
    short: "Подбор ассортимента, требования к ввозу и первая поставка — для тех, кто начинает импорт.",
    metaTitle: "Выход на рынок: импорт витаминов и спортпита с нуля",
    metaDescription:
      "Начинаете импорт витаминов, БАДов или спортпита или заходите в новую страну? Поможем подобрать ассортимент, разобраться в требованиях к ввозу и спланировать первую поставку.",
    kicker: "Услуги · Старт импорта",
    title: "Выход на новый рынок: поддержка импортёра",
    lead: "Для компаний, которые начинают импорт витаминов, БАДов и спортивного питания или заходят в новую страну: помогаем выбрать ассортимент, разобраться в требованиях к ввозу и спланировать первую поставку.",
    highlights: ["Ассортимент под ваш рынок и канал", "Требования к ввозу — до заказа", "Первая поставка от $5 000 на бренд"],
    sections: [
      {
        title: "Чем помогаем",
        points: [
          { icon: "layers", title: "Подбор ассортимента", body: "Предложим позиции под ваш канал продаж — аптеки, маркетплейсы или спортивный ритейл — и бюджет первой партии." },
          { icon: "file", title: "Требования к ввозу", body: "Подскажем, какие разрешения и регистрация нужны в вашей стране и какие документы производителя для них понадобятся." },
          { icon: "route", title: "Планирование поставки", body: "Объём, сроки и логистика первой партии — с расчётом под вашу страну." },
        ],
      },
      {
        title: "С чего начать",
        points: [
          { title: "1. Расскажите о планах", body: "Страна, канал продаж, категории и ориентировочный бюджет." },
          { title: "2. Получите прайс и план", body: "Прайс по подобранным позициям за 1 рабочий день и шаги до первой поставки." },
          { title: "3. Первая поставка", body: "Отгрузка 14–28 дней с момента оплаты, минимальный заказ — $5 000 на бренд." },
        ],
      },
    ],
    articles: ["import-supplements-kazakhstan", "eaeu-sgr-supplements", "import-supplements-uzbekistan", "supplier-documents-coa-gmp"],
    faq: [
      { q: "Вы оформляете регистрацию продукции за импортёра?", a: "Регистрацию в стране ввоза оформляет импортёр или его представитель. Мы подскажем требования и подготовим документы производителя, которые для неё нужны." },
      { q: "С какого объёма можно начать?", a: "Минимальный заказ — $5 000 на один бренд. Для старта часто достаточно одного бренда." },
      { q: "Вы работаете с компаниями, которые только открываются?", a: "Да, если компания зарегистрирована как юридическое лицо и планирует оптовые закупки. Розничные заказы мы не принимаем." },
    ],
  },
];

const EN: TopicPage[] = [
  {
    slug: "wholesale",
    icon: "boxes",
    name: "Wholesale supply",
    short: "29+ US and EU brands direct from manufacturers — from a first order to regular supply.",
    metaTitle: "Wholesale vitamins, supplements and sports nutrition from the US & EU",
    metaDescription:
      "Wholesale supply of vitamins, supplements and sports nutrition from 29+ US and European brands, direct from manufacturers. Price list in 1 day, shipping in 14–28 days, from $5,000 per brand.",
    kicker: "Services · Wholesale",
    title: "Wholesale supply of vitamins, supplements and sports nutrition",
    lead: "We supply US and European brands from our warehouses in the US and EU. We work under direct contracts with manufacturers — no traders in the chain — so prices are up to 35% below buying through intermediaries.",
    highlights: ["Price list for your SKUs in 1 business day", "Shipping in 14–28 days from payment", "From $5,000 per brand"],
    sections: [
      {
        title: "What we supply",
        intro: "We put the range together for your sales channel — from the pharmacy shelf to marketplaces.",
        points: [
          { icon: "pill", title: "Vitamins & minerals", body: "Vitamin D3, magnesium, zinc, vitamin C, multivitamins. Brands: NOW Foods, Solgar, Swanson, Life Extension." },
          { icon: "layers", title: "Clinical supplements", body: "Probiotics, omega-3, CoQ10, specialised formulas. Brands: Pure Encapsulations, Life Extension, Solgar." },
          { icon: "chart", title: "Sports nutrition", body: "Protein, amino acids, creatine, pre-workouts. Brands: Optimum Nutrition, Dymatize, BSN, Myprotein, OstroVit." },
        ],
      },
      {
        title: "Terms",
        points: [
          { icon: "tag", title: "Price", body: "Direct manufacturer contracts — up to 35% below buying via traders. Price list in USD." },
          { icon: "receipt", title: "Minimum order", body: "$5,000 per brand. Start with one brand and add more over time." },
          { icon: "clock", title: "Lead times", body: "Price list in 1 business day. Shipping in 14–28 days from payment." },
          { icon: "globe", title: "Payment", body: "In US dollars; KZT and UZS by agreement." },
        ],
      },
      {
        title: "How an order works",
        points: [
          { title: "1. Request", body: "Your SKU list or categories, volume and destination country." },
          { title: "2. Price list in 1 business day", body: "Prices for your items plus a logistics estimate." },
          { title: "3. Order", body: "We fix prices, volume and shipping dates." },
          { title: "4. Shipping in 14–28 days", body: "From payment, from our US and EU warehouses." },
        ],
      },
    ],
    articles: ["direct-contract-vs-trader", "landed-cost-supplements", "choose-wholesale-supplier"],
    faq: [
      { q: "What is the minimum order?", a: "$5,000 per brand. You can combine items within a brand." },
      { q: "Can I get prices for just a few items?", a: "Yes. Send the SKUs or categories you are interested in and we'll quote them within 1 business day." },
      { q: "Where do you ship from?", a: "From our warehouses in the US and EU. Shipping takes 14–28 days from payment." },
    ],
  },
  {
    slug: "brand-representation",
    icon: "badge",
    name: "Brand representation",
    short: "For US and EU manufacturers: we grow your brand in Central Asia, the Caucasus and the UAE.",
    metaTitle: "Brand representation for supplement brands in Central Asia & the UAE",
    metaDescription:
      "We represent US and European vitamin, supplement and sports nutrition brands in Kazakhstan, Uzbekistan, the Caucasus, Mongolia and the UAE: wholesale partners, assortment, supply.",
    kicker: "Services · For brands",
    title: "Brand representation in Central Asia, the Caucasus and the UAE",
    lead: "We help US and European manufacturers of vitamins, supplements and sports nutrition enter nine markets: we find wholesale partners, plan the assortment around demand and manage supply.",
    highlights: ["9 focus countries", "Distributors, pharmacy chains, marketplaces", "Warehouses in the US and EU"],
    sections: [
      {
        title: "What a brand gets",
        points: [
          { icon: "globe", title: "New markets", body: "Kazakhstan, Uzbekistan, Tajikistan, Kyrgyzstan, Azerbaijan, Georgia, Armenia, Mongolia and the UAE." },
          { icon: "handshake", title: "Wholesale partners", body: "We work with distributors, pharmacy chains, online stores and marketplace sellers." },
          { icon: "layers", title: "Market-fit assortment", body: "We pick items for each country's demand and sales channels instead of shipping the whole catalogue." },
          { icon: "route", title: "Logistics", body: "Supply from our US and EU warehouses to partners in the region, 14–28 days from payment." },
        ],
      },
      {
        title: "Who it's for",
        points: [
          { title: "US and EU manufacturers", body: "Vitamin, supplement and sports nutrition brands that want to sell in Central Asia, the Caucasus, Mongolia and the UAE." },
          { title: "Brands without a team in the region", body: "When you need a partner who knows local sales channels and works with wholesale buyers." },
        ],
      },
    ],
    articles: ["import-supplements-kazakhstan", "supplement-registration-uae"],
    faq: [
      { q: "Which brands do you work with?", a: "Our portfolio has 29+ brands, including NOW Foods, Solgar, Optimum Nutrition, Life Extension, Pure Encapsulations, Swanson, BSN, Dymatize, Myprotein and OstroVit." },
      { q: "Which countries do you cover?", a: "Kazakhstan, Uzbekistan, Tajikistan, Kyrgyzstan, Azerbaijan, Georgia, Armenia, Mongolia and the UAE." },
      { q: "How do we start?", a: "Use the form on the contacts page: tell us about your brand and target markets, and a manager will get in touch." },
    ],
  },
  {
    slug: "market-entry",
    icon: "compass",
    name: "Market entry",
    short: "Assortment, import requirements and a first shipment — for companies starting to import.",
    metaTitle: "Market entry: start importing vitamins and sports nutrition",
    metaDescription:
      "Starting to import vitamins, supplements or sports nutrition, or entering a new country? We help you choose the assortment, understand import requirements and plan your first shipment.",
    kicker: "Services · Getting started",
    title: "Market entry support for importers",
    lead: "For companies starting to import vitamins, supplements and sports nutrition, or entering a new country: we help you choose the assortment, understand import requirements and plan the first shipment.",
    highlights: ["Assortment for your market and channel", "Import requirements before you order", "First order from $5,000 per brand"],
    sections: [
      {
        title: "How we help",
        points: [
          { icon: "layers", title: "Assortment", body: "Items for your sales channel — pharmacies, marketplaces or sports retail — and your first-order budget." },
          { icon: "file", title: "Import requirements", body: "Which permits and registration your country requires, and which manufacturer documents you'll need for them." },
          { icon: "route", title: "Shipment planning", body: "Volume, timing and logistics of the first order, calculated for your country." },
        ],
      },
      {
        title: "Getting started",
        points: [
          { title: "1. Tell us your plans", body: "Country, sales channel, categories and an indicative budget." },
          { title: "2. Get a price list and a plan", body: "Prices for the selected items in 1 business day and the steps to the first shipment." },
          { title: "3. First shipment", body: "Shipping in 14–28 days from payment; minimum order $5,000 per brand." },
        ],
      },
    ],
    articles: ["import-supplements-kazakhstan", "eaeu-sgr-supplements", "import-supplements-uzbekistan", "supplier-documents-coa-gmp"],
    faq: [
      { q: "Do you register products on the importer's behalf?", a: "Registration in the destination country is filed by the importer or their representative. We explain the requirements and provide the manufacturer documents it needs." },
      { q: "What volume can we start with?", a: "The minimum order is $5,000 per brand. One brand is often enough to start." },
      { q: "Do you work with newly founded companies?", a: "Yes, if the company is a registered legal entity planning wholesale purchases. We don't take retail orders." },
    ],
  },
];

export function services(lang: Lang): TopicPage[] {
  return lang === "en" ? EN : RU;
}

export function service(lang: Lang, slug: string): TopicPage | undefined {
  return services(lang).find((s) => s.slug === slug);
}

export const SERVICES_INDEX = {
  ru: {
    metaTitle: "Услуги: оптовые поставки и представительство брендов БАДов",
    metaDescription:
      "Оптовые поставки витаминов, БАДов и спортпита из США и ЕС, представительство брендов и поддержка выхода на рынок в Центральной Азии, на Кавказе и в ОАЭ.",
    kicker: "Услуги",
    title: "Услуги KIQ Labs Global",
    lead: "Три направления работы — от оптовой поставки до представительства бренда на новом рынке.",
  },
  en: {
    metaTitle: "Services: wholesale supply and brand representation",
    metaDescription:
      "Wholesale supply of US and EU vitamins, supplements and sports nutrition, brand representation and market entry support in Central Asia, the Caucasus and the UAE.",
    kicker: "Services",
    title: "KIQ Labs Global services",
    lead: "Three lines of work — from wholesale supply to representing a brand in a new market.",
  },
} satisfies Record<Lang, unknown>;
