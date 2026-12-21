import type { Lang } from "../config";
import type { TopicPage } from "./types";

const RU: TopicPage[] = [
  {
    slug: "distributors",
    icon: "truck",
    name: "Дистрибьюторам",
    short: "Регулярные поставки 29+ брендов под ваш регион и каналы сбыта.",
    metaTitle: "Витамины и спортпит оптом для дистрибьюторов — напрямую от производителей",
    metaDescription:
      "Поставки витаминов, БАДов и спортивного питания для дистрибьюторов в Центральной Азии, на Кавказе и в ОАЭ: 29+ брендов США и ЕС, цена до −35% к трейдерам, отгрузка 14–28 дней.",
    kicker: "Клиентам · Дистрибьюторы",
    title: "Поставки для дистрибьюторов витаминов и спортивного питания",
    lead: "Регулярные поставки 29+ брендов из США и Европы под ваш регион и каналы сбыта — напрямую от производителей, без цепочки трейдеров.",
    highlights: ["До −35% к закупке через трейдеров", "Отгрузка 14–28 дней", "Прайс за 1 рабочий день"],
    sections: [
      {
        title: "Что вы получаете",
        points: [
          { icon: "tag", title: "Закупочная цена без посредников", body: "Прямые контракты с фабриками — до −35% к закупке через трейдеров. Больше маржи для вас и ваших клиентов." },
          { icon: "clock", title: "Предсказуемые сроки", body: "Отгрузка 14–28 дней с момента оплаты со складов в США и ЕС — можно планировать загрузку." },
          { icon: "layers", title: "Широкий портфель", body: "Витамины, клинические БАДы и спортивное питание 29+ брендов в одном прайсе." },
          { icon: "globe", title: "Оплата в удобной валюте", body: "USD, а также тенге и сумы по договорённости." },
        ],
      },
      {
        title: "Как начать",
        points: [
          { title: "1. Заявка", body: "Регион, каналы сбыта, бренды или категории и плановый объём." },
          { title: "2. Прайс", body: "Цены по вашему SKU-листу и расчёт логистики за 1 рабочий день." },
          { title: "3. Первая поставка", body: "От $5 000 на один бренд, отгрузка 14–28 дней с момента оплаты." },
        ],
      },
    ],
    articles: ["direct-contract-vs-trader", "choose-wholesale-supplier", "landed-cost-supplements"],
    faq: [
      { q: "Можно ли закупать несколько брендов в одной поставке?", a: "Да. Минимальный заказ считается на каждый бренд — $5 000, — а отгрузить их можно вместе." },
      { q: "Работаете ли вы с эксклюзивом на регион?", a: "Условия по региону обсуждаем индивидуально — напишите нам, какие бренды и территории вас интересуют." },
      { q: "Как часто можно делать заказы?", a: "По мере необходимости: каждый заказ отгружается за 14–28 дней с момента оплаты." },
    ],
  },
  {
    slug: "pharmacies",
    icon: "pill",
    name: "Аптечным сетям",
    short: "Витамины и клинические БАДы брендов, которые знают покупатели.",
    metaTitle: "Витамины и БАДы оптом для аптечных сетей — бренды США и Европы",
    metaDescription:
      "Оптовые поставки витаминов и клинических БАДов для аптечных сетей: Solgar, NOW Foods, Life Extension, Pure Encapsulations и другие бренды США и ЕС напрямую от производителей.",
    kicker: "Клиентам · Аптеки",
    title: "Витамины и БАДы для аптечных сетей",
    lead: "Ассортимент брендов из США и Европы для аптечной полки: витамины, минералы, пробиотики, омега-3 и специализированные формулы — напрямую от производителей.",
    highlights: ["Бренды, которые ищут покупатели", "Прямые поставки — меньше риск подделок", "От $5 000 на бренд"],
    sections: [
      {
        title: "Почему аптеки работают с нами",
        points: [
          { icon: "shield", title: "Подлинность", body: "Продукция идёт от производителя по прямому контракту, без перепродажи через третьих лиц. Это снижает риск подделок и серого импорта." },
          { icon: "badge", title: "Узнаваемые бренды", body: "Solgar, NOW Foods, Life Extension, Pure Encapsulations, Swanson — бренды, которые покупатели ищут по названию." },
          { icon: "tag", title: "Закупочная цена", body: "До −35% к закупке через трейдеров — запас по марже на аптечной полке." },
        ],
      },
      {
        title: "Популярные категории для аптек",
        points: [
          { title: "Витамины и минералы", body: "Витамин D3, магний, цинк, витамин C, B-комплекс, мультивитамины." },
          { title: "Клинические БАДы", body: "Пробиотики, омега-3, коэнзим Q10, формулы для суставов и пищеварения." },
          { title: "Травы и экстракты", body: "Растительные экстракты и специализированные формулы ведущих брендов." },
        ],
      },
    ],
    articles: ["supplier-documents-coa-gmp", "eaeu-sgr-supplements", "choose-wholesale-supplier"],
    faq: [
      { q: "Какие документы вы предоставляете на партию?", a: "Документы производителя на партию, например сертификат анализа (CoA), — по запросу. Перечень обсудим под требования вашей страны." },
      { q: "Можно ли закупить небольшую партию для теста?", a: "Минимальный заказ — $5 000 на один бренд. Для теста можно взять несколько позиций одного бренда." },
      { q: "Сколько идёт поставка?", a: "14–28 дней с момента оплаты." },
    ],
  },
  {
    slug: "marketplaces",
    icon: "cart",
    name: "Интернет-магазинам и селлерам",
    short: "Бренды с высоким спросом для Kaspi, Uzum, Noon и Amazon.",
    metaTitle: "Витамины и спортпит оптом для селлеров Kaspi, Uzum, Noon и Amazon",
    metaDescription:
      "Опт для интернет-магазинов и селлеров маркетплейсов: витамины, БАДы и спортивное питание брендов США и ЕС напрямую от производителей. От $5 000 на бренд, отгрузка 14–28 дней.",
    kicker: "Клиентам · E-commerce",
    title: "Опт для интернет-магазинов и селлеров маркетплейсов",
    lead: "Закупка популярных брендов витаминов и спортивного питания для Kaspi, Uzum, Noon, Amazon и вашего интернет-магазина — напрямую от производителей.",
    highlights: ["Бренды с высоким спросом", "Цена, которая оставляет маржу", "Можно начать с одного бренда"],
    sections: [
      {
        title: "Что важно для селлера",
        points: [
          { icon: "chart", title: "Ходовой ассортимент", body: "Бренды, которые покупатели ищут по названию: NOW Foods, Optimum Nutrition, Solgar, Myprotein, Dymatize." },
          { icon: "tag", title: "Маржа", body: "Прямые контракты с фабриками — до −35% к закупке через трейдеров. Запас по цене против конкурентов на площадке." },
          { icon: "receipt", title: "Порог входа", body: "От $5 000 на один бренд: можно начать с одного бренда и расширяться по мере продаж." },
          { icon: "clock", title: "Пополнение запаса", body: "Отгрузка 14–28 дней с момента оплаты — дозаказ без долгого ожидания." },
        ],
      },
      {
        title: "Площадки в наших странах",
        points: [
          { title: "Kaspi — Казахстан", body: "Крупнейшая площадка Казахстана для онлайн-продаж." },
          { title: "Uzum — Узбекистан", body: "Ведущий маркетплейс Узбекистана." },
          { title: "Noon и Amazon — ОАЭ", body: "Основные маркетплейсы для продаж в Эмиратах." },
        ],
      },
    ],
    articles: ["landed-cost-supplements", "import-supplements-kazakhstan", "import-supplements-uzbekistan"],
    faq: [
      { q: "Вы продаёте на маркетплейсах сами?", a: "Нет. Мы поставляем товар оптом компаниям, а продают на площадках наши клиенты." },
      { q: "Какой минимальный заказ для селлера?", a: "$5 000 на один бренд — как и для остальных клиентов." },
      { q: "Можно ли купить одну позицию?", a: "Да, если заказ по бренду набирает минимальную сумму $5 000." },
    ],
  },
];

const EN: TopicPage[] = [
  {
    slug: "distributors",
    icon: "truck",
    name: "Distributors",
    short: "Regular supply of 29+ brands for your region and sales channels.",
    metaTitle: "Wholesale vitamins and sports nutrition for distributors",
    metaDescription:
      "Vitamins, supplements and sports nutrition for distributors in Central Asia, the Caucasus and the UAE: 29+ US and EU brands, up to 35% below traders, shipping in 14–28 days.",
    kicker: "Clients · Distributors",
    title: "Supply for vitamin and sports nutrition distributors",
    lead: "Regular supply of 29+ US and European brands for your region and sales channels — direct from manufacturers, without a chain of traders.",
    highlights: ["Up to 35% below traders", "Shipping in 14–28 days", "Price list in 1 business day"],
    sections: [
      {
        title: "What you get",
        points: [
          { icon: "tag", title: "No-middleman pricing", body: "Direct manufacturer contracts — up to 35% below buying via traders. More margin for you and your customers." },
          { icon: "clock", title: "Predictable lead times", body: "Shipping in 14–28 days from payment from our US and EU warehouses, so you can plan stock." },
          { icon: "layers", title: "Broad portfolio", body: "Vitamins, clinical supplements and sports nutrition from 29+ brands in one price list." },
          { icon: "globe", title: "Flexible currency", body: "USD; KZT and UZS by agreement." },
        ],
      },
      {
        title: "How to start",
        points: [
          { title: "1. Request", body: "Region, sales channels, brands or categories and planned volume." },
          { title: "2. Price list", body: "Prices for your SKU list plus logistics in 1 business day." },
          { title: "3. First shipment", body: "From $5,000 per brand, shipping in 14–28 days from payment." },
        ],
      },
    ],
    articles: ["direct-contract-vs-trader", "choose-wholesale-supplier", "landed-cost-supplements"],
    faq: [
      { q: "Can I order several brands in one shipment?", a: "Yes. The minimum of $5,000 applies per brand, and the brands can ship together." },
      { q: "Do you offer regional exclusivity?", a: "Regional terms are discussed individually — tell us which brands and territories you are interested in." },
      { q: "How often can we order?", a: "Whenever you need: each order ships in 14–28 days from payment." },
    ],
  },
  {
    slug: "pharmacies",
    icon: "pill",
    name: "Pharmacy chains",
    short: "Vitamins and clinical supplements from brands shoppers know.",
    metaTitle: "Wholesale vitamins and supplements for pharmacy chains",
    metaDescription:
      "Wholesale vitamins and clinical supplements for pharmacy chains: Solgar, NOW Foods, Life Extension, Pure Encapsulations and other US and EU brands direct from manufacturers.",
    kicker: "Clients · Pharmacies",
    title: "Vitamins and supplements for pharmacy chains",
    lead: "US and European brands for the pharmacy shelf: vitamins, minerals, probiotics, omega-3 and specialised formulas — direct from manufacturers.",
    highlights: ["Brands shoppers ask for", "Direct supply — lower counterfeit risk", "From $5,000 per brand"],
    sections: [
      {
        title: "Why pharmacies work with us",
        points: [
          { icon: "shield", title: "Authenticity", body: "Products come from the manufacturer under a direct contract, not resold through third parties — lowering the risk of counterfeits and grey imports." },
          { icon: "badge", title: "Known brands", body: "Solgar, NOW Foods, Life Extension, Pure Encapsulations, Swanson — brands shoppers search for by name." },
          { icon: "tag", title: "Purchase price", body: "Up to 35% below buying via traders — room for margin on the shelf." },
        ],
      },
      {
        title: "Popular pharmacy categories",
        points: [
          { title: "Vitamins & minerals", body: "Vitamin D3, magnesium, zinc, vitamin C, B-complex, multivitamins." },
          { title: "Clinical supplements", body: "Probiotics, omega-3, CoQ10, joint and digestive formulas." },
          { title: "Herbs & extracts", body: "Botanical extracts and specialised formulas from leading brands." },
        ],
      },
    ],
    articles: ["supplier-documents-coa-gmp", "eaeu-sgr-supplements", "choose-wholesale-supplier"],
    faq: [
      { q: "Which documents do you provide per batch?", a: "Manufacturer batch documents such as a Certificate of Analysis (CoA) are available on request. We'll agree the list for your country's requirements." },
      { q: "Can we order a small test batch?", a: "The minimum order is $5,000 per brand. For a test you can take several items from one brand." },
      { q: "How long does delivery take?", a: "14–28 days from payment." },
    ],
  },
  {
    slug: "marketplaces",
    icon: "cart",
    name: "Online stores & sellers",
    short: "High-demand brands for Kaspi, Uzum, Noon and Amazon.",
    metaTitle: "Wholesale vitamins and sports nutrition for marketplace sellers",
    metaDescription:
      "Wholesale for online stores and marketplace sellers: US and EU vitamins, supplements and sports nutrition direct from manufacturers. From $5,000 per brand, shipping in 14–28 days.",
    kicker: "Clients · E-commerce",
    title: "Wholesale for online stores and marketplace sellers",
    lead: "Buy popular vitamin and sports nutrition brands for Kaspi, Uzum, Noon, Amazon and your own online store — direct from manufacturers.",
    highlights: ["High-demand brands", "Prices that leave margin", "Start with a single brand"],
    sections: [
      {
        title: "What matters to sellers",
        points: [
          { icon: "chart", title: "Fast-moving range", body: "Brands shoppers search for by name: NOW Foods, Optimum Nutrition, Solgar, Myprotein, Dymatize." },
          { icon: "tag", title: "Margin", body: "Direct manufacturer contracts — up to 35% below buying via traders, leaving room to compete on price." },
          { icon: "receipt", title: "Entry threshold", body: "From $5,000 per brand: start with one brand and grow with your sales." },
          { icon: "clock", title: "Restocking", body: "Shipping in 14–28 days from payment — reorder without long waits." },
        ],
      },
      {
        title: "Marketplaces in our countries",
        points: [
          { title: "Kaspi — Kazakhstan", body: "Kazakhstan's largest online sales platform." },
          { title: "Uzum — Uzbekistan", body: "Uzbekistan's leading marketplace." },
          { title: "Noon and Amazon — UAE", body: "The main marketplaces for selling in the Emirates." },
        ],
      },
    ],
    articles: ["landed-cost-supplements", "import-supplements-kazakhstan", "import-supplements-uzbekistan"],
    faq: [
      { q: "Do you sell on marketplaces yourselves?", a: "No. We supply companies wholesale; our clients sell on the platforms." },
      { q: "What is the minimum order for sellers?", a: "$5,000 per brand — the same as for other clients." },
      { q: "Can I buy a single item?", a: "Yes, as long as the order for that brand reaches the $5,000 minimum." },
    ],
  },
];

export function clients(lang: Lang): TopicPage[] {
  return lang === "en" ? EN : RU;
}

export function client(lang: Lang, slug: string): TopicPage | undefined {
  return clients(lang).find((c) => c.slug === slug);
}

export const CLIENTS_INDEX = {
  ru: {
    metaTitle: "Клиентам: дистрибьюторы, аптечные сети, интернет-магазины",
    metaDescription:
      "С кем работает KIQ Labs Global: дистрибьюторы, аптечные сети, интернет-магазины и селлеры маркетплейсов. Только юридические лица, опт от $5 000 на бренд.",
    kicker: "Клиентам",
    title: "С кем мы работаем",
    lead: "Только юридические лица: дистрибьюторы, аптечные сети, интернет-магазины и селлеры маркетплейсов. Розничные заказы не принимаем.",
  },
  en: {
    metaTitle: "Clients: distributors, pharmacy chains, online stores",
    metaDescription:
      "Who KIQ Labs Global works with: distributors, pharmacy chains, online stores and marketplace sellers. Companies only, wholesale from $5,000 per brand.",
    kicker: "Clients",
    title: "Who we work with",
    lead: "Companies only: distributors, pharmacy chains, online stores and marketplace sellers. We don't take retail orders.",
  },
} satisfies Record<Lang, unknown>;
