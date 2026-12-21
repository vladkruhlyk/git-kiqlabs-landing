import { COUNTRIES, type CountryCode } from "@/lib/b2b/countries";
import type { Lang } from "../config";
import type { QA } from "./types";

type Regime = "eaeu" | "eaeu-observer" | "national" | "uae";

type MarketDef = {
  code: CountryCode;
  slug: string;
  /** «в Казахстане» — предложный падеж для заголовков. */
  prep: string;
  regime: Regime;
  currency: { ru: string; en: string };
  /** Статьи «Что почитать перед ввозом». */
  articles: string[];
};

const DEFS: MarketDef[] = [
  { code: "kz", slug: "kazakhstan", prep: "в Казахстане", regime: "eaeu", currency: { ru: "USD или тенге", en: "USD or KZT" }, articles: ["import-supplements-kazakhstan", "data-matrix-marking-kazakhstan", "sell-supplements-kaspi"] },
  { code: "uz", slug: "uzbekistan", prep: "в Узбекистане", regime: "eaeu-observer", currency: { ru: "USD или сумы", en: "USD or UZS" }, articles: ["import-supplements-uzbekistan", "asl-belgisi-uzbekistan", "sell-supplements-uzum"] },
  { code: "tj", slug: "tajikistan", prep: "в Таджикистане", regime: "national", currency: { ru: "USD", en: "USD" }, articles: ["import-supplements-tajikistan", "supplier-documents-coa-gmp", "landed-cost-supplements"] },
  { code: "kg", slug: "kyrgyzstan", prep: "в Кыргызстане", regime: "eaeu", currency: { ru: "USD", en: "USD" }, articles: ["import-supplements-kyrgyzstan", "eaeu-sgr-supplements", "supplement-label-eaeu"] },
  { code: "az", slug: "azerbaijan", prep: "в Азербайджане", regime: "national", currency: { ru: "USD", en: "USD" }, articles: ["supplement-registration-azerbaijan", "supplier-documents-coa-gmp", "choose-wholesale-supplier"] },
  { code: "ge", slug: "georgia", prep: "в Грузии", regime: "national", currency: { ru: "USD", en: "USD" }, articles: ["import-supplements-georgia", "supplier-documents-coa-gmp", "choose-wholesale-supplier"] },
  { code: "am", slug: "armenia", prep: "в Армении", regime: "eaeu", currency: { ru: "USD", en: "USD" }, articles: ["import-supplements-armenia", "eaeu-sgr-supplements", "supplement-label-eaeu"] },
  { code: "mn", slug: "mongolia", prep: "в Монголии", regime: "national", currency: { ru: "USD", en: "USD" }, articles: ["import-supplements-mongolia", "supplier-documents-coa-gmp", "landed-cost-supplements"] },
  { code: "ae", slug: "uae", prep: "в ОАЭ", regime: "uae", currency: { ru: "USD", en: "USD" }, articles: ["supplement-registration-uae", "sell-supplements-noon-amazon-uae", "supplier-documents-coa-gmp"] },
];

const REGIME = {
  ru: {
    eaeu: {
      label: "Член ЕАЭС",
      note: "Страна входит в ЕАЭС: для БАДов и специализированной пищевой продукции действуют единые технические регламенты Союза, а перед продажей продукция проходит государственную регистрацию (СГР). Требования к маркировке и документам лучше проверить до первого заказа.",
    },
    "eaeu-observer": {
      label: "Наблюдатель ЕАЭС, национальные правила",
      note: "Узбекистан не входит в ЕАЭС (у страны статус наблюдателя), поэтому регистрация и ввоз БАДов идут по национальным правилам. Проверьте требования к регистрации, маркировке и сертификации до первого заказа.",
    },
    national: {
      label: "Национальные правила",
      note: "Страна не входит в ЕАЭС, поэтому для ввоза БАДов действуют национальные требования. Сверьте их с регулятором и таможенным брокером до первой поставки — подскажем, какие документы производителя понадобятся.",
    },
    uae: {
      label: "Регистрация у регуляторов ОАЭ",
      note: "Чтобы продавать БАДы в ОАЭ, продукцию регистрируют у регуляторов страны, а ввоз оформляет местная компания-импортёр. Подробности — в статье о регистрации БАДов в ОАЭ.",
    },
  },
  en: {
    eaeu: {
      label: "EAEU member",
      note: "The country is an EAEU member: dietary supplements and specialised food follow the Union's common technical regulations and need state registration (SGR) before sale. Check labelling and document requirements before your first order.",
    },
    "eaeu-observer": {
      label: "EAEU observer, national rules",
      note: "Uzbekistan is not an EAEU member (it has observer status), so registration and import of supplements follow national rules. Check registration, labelling and certification requirements before your first order.",
    },
    national: {
      label: "National rules",
      note: "The country is not part of the EAEU, so national rules apply to importing supplements. Confirm them with the regulator and a customs broker before the first shipment — we'll tell you which manufacturer documents you'll need.",
    },
    uae: {
      label: "Registration with UAE regulators",
      note: "To sell supplements in the UAE, products are registered with the country's regulators and imported by a local importer of record. See our article on supplement registration in the UAE.",
    },
  },
} satisfies Record<Lang, Record<Regime, { label: string; note: string }>>;

export type Market = {
  code: CountryCode;
  slug: string;
  flag: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  facts: { label: string; value: string }[];
  importTitle: string;
  importNote: string;
  articles: string[];
  faq: QA[];
};

function build(lang: Lang, d: MarketDef): Market {
  const c = COUNTRIES[d.code];
  const regime = REGIME[lang][d.regime];
  const marketplace = lang === "en" ? c.en.marketplace : c.marketplace;
  if (lang === "en") {
    const ref = c.en.ref;
    return {
      code: d.code,
      slug: d.slug,
      flag: c.flag,
      name: c.en.name,
      metaTitle: `Wholesale vitamins and supplements in ${ref} — supply from the US & EU`,
      metaDescription: `Wholesale supply of vitamins, supplements and sports nutrition to ${ref}: 29+ US and EU brands direct from manufacturers, shipping in 14–28 days, from $5,000 per brand.`,
      title: `Wholesale vitamins and supplements for ${ref}`,
      lead: `KIQ Labs Global supplies vitamins, dietary supplements and sports nutrition from US and European brands to companies in ${ref}: distributors, pharmacy chains and online stores. Direct manufacturer contracts, shipping in 14–28 days.`,
      facts: [
        { label: "Regulation", value: regime.label },
        ...(marketplace ? [{ label: "Marketplaces", value: marketplace }] : []),
        { label: "Payment", value: d.currency.en },
        { label: "Shipping", value: "14–28 days from payment" },
        { label: "Minimum order", value: "$5,000 per brand" },
      ],
      importTitle: `Importing supplements into ${ref}`,
      importNote: regime.note,
      articles: d.articles,
      faq: [
        { q: `How long does delivery to ${ref} take?`, a: "14–28 days from payment, from our warehouses in the US and EU." },
        { q: "Which currency can we pay in?", a: `${d.currency.en}. The price list is issued in US dollars.` },
        { q: "What is the minimum order?", a: "$5,000 per brand. You can combine items within a brand and ship several brands together." },
      ],
    };
  }
  return {
    code: d.code,
    slug: d.slug,
    flag: c.flag,
    name: c.name,
    metaTitle: `Витамины и БАДы оптом ${d.prep} — поставки из США и ЕС`,
    metaDescription: `Оптовые поставки витаминов, БАДов и спортивного питания ${d.prep}: 29+ брендов США и Европы напрямую от производителей, отгрузка 14–28 дней, от $5 000 на бренд.`,
    title: `Поставки витаминов и БАДов оптом в ${c.acc}`,
    lead: `KIQ Labs Global поставляет витамины, БАДы и спортивное питание брендов из США и Европы компаниям ${c.gen}: дистрибьюторам, аптечным сетям и интернет-магазинам. Прямые контракты с производителями, отгрузка 14–28 дней.`,
    facts: [
      { label: "Регулирование", value: regime.label },
      ...(marketplace ? [{ label: "Маркетплейсы", value: marketplace }] : []),
      { label: "Оплата", value: d.currency.ru },
      { label: "Сроки", value: "14–28 дней с момента оплаты" },
      { label: "Минимальный заказ", value: "$5 000 на бренд" },
    ],
    importTitle: `Ввоз БАДов ${d.prep}: что важно знать`,
    importNote: regime.note,
    articles: d.articles,
    faq: [
      { q: `Сколько идёт поставка в ${c.acc}?`, a: "14–28 дней с момента оплаты, со складов в США и ЕС." },
      { q: "В какой валюте можно оплатить?", a: `${d.currency.ru}. Прайс выставляем в долларах США.` },
      { q: "Какой минимальный заказ?", a: "$5 000 на один бренд. Позиции внутри бренда можно сочетать, а несколько брендов — отгрузить вместе." },
    ],
  };
}

export function markets(lang: Lang): Market[] {
  return DEFS.map((d) => build(lang, d));
}

export function market(lang: Lang, slug: string): Market | undefined {
  const d = DEFS.find((x) => x.slug === slug);
  return d ? build(lang, d) : undefined;
}

export const MARKET_SLUGS = DEFS.map((d) => d.slug);

export const MARKETS_INDEX = {
  ru: {
    metaTitle: "Рынки: поставки витаминов и БАДов в Центральную Азию, на Кавказ и в ОАЭ",
    metaDescription:
      "Поставляем витамины, БАДы и спортпит в Казахстан, Узбекистан, Таджикистан, Кыргызстан, Азербайджан, Грузию, Армению, Монголию и ОАЭ. Отгрузка 14–28 дней.",
    kicker: "Рынки",
    title: "Рынки поставок",
    lead: "Девять стран в фокусе: Центральная Азия, Кавказ, Монголия и ОАЭ. Офисы в Чикаго, Варшаве и Дубае, склады в США и ЕС.",
  },
  en: {
    metaTitle: "Markets: supplying vitamins to Central Asia, the Caucasus and the UAE",
    metaDescription:
      "We supply vitamins, supplements and sports nutrition to Kazakhstan, Uzbekistan, Tajikistan, Kyrgyzstan, Azerbaijan, Georgia, Armenia, Mongolia and the UAE. Shipping in 14–28 days.",
    kicker: "Markets",
    title: "Supply markets",
    lead: "Nine focus countries across Central Asia, the Caucasus, Mongolia and the UAE. Offices in Chicago, Warsaw and Dubai; warehouses in the US and EU.",
  },
} satisfies Record<Lang, unknown>;
