import type { B2BLang } from "./i18n";

/**
 * Единые данные ветки /b2b. Цифры в текстах берутся только отсюда, чтобы на
 * лендинге, в квизе и гайде они не расходились.
 */

const FACTS_RU = {
  discount: "до −35%",
  shipping: "14–28 дней",
  priceIn: "1 рабочий день",
  brands: "29+",
  countries: "9 стран",
  minOrder: "$5 000",
};

export const FACTS: Record<B2BLang, typeof FACTS_RU> = {
  ru: FACTS_RU,
  en: {
    discount: "up to −35%",
    shipping: "14–28 days",
    priceIn: "1 business day",
    brands: "29+",
    countries: "9 countries",
    minOrder: "$5,000",
  },
};

export const PHONE = "+1 (312) 681-7103";
export const PHONE_HREF = "tel:+13126817103";
export const EMAIL = "info@kiqlabs.global";

/** Объём закупки в месяц. Первый вариант — ниже минимального заказа. */
export const VOLUMES = ["до $5 000", "$5 000–20 000", "$20 000–50 000", "$50 000+"] as const;
export const LOW_VOLUME = VOLUMES[0];

export const BUSINESS_TYPES = [
  "Дистрибьютор",
  "Аптечная сеть",
  "Интернет-магазин или маркетплейс",
  "Другое B2B",
] as const;

/** Тип бизнеса в гайде: «Планирую запуск» — не квалифицированный лид. */
export const PLANNING_LAUNCH = "Планирую запуск";
export const GUIDE_BUSINESS_TYPES = [
  "Дистрибьютор",
  "Аптечная сеть",
  "Интернет-магазин или маркетплейс",
  PLANNING_LAUNCH,
] as const;

/**
 * Бренды для ленты логотипов. logo — SVG в public/media/brands (с официальных
 * сайтов брендов), ratio — ширина/высота его viewBox. Логотипы выводятся в
 * родных цветах; tint — для белых SVG (рассчитаны на тёмную шапку своего сайта):
 * такой логотип перекрашивается в один цвет, иначе на светлом фоне его не видно.
 * Без logo бренд выводится названием.
 */
export type Brand = { name: string; logo?: string; ratio?: number; tint?: string };

const LOGO_INK = "var(--color-carbon)";

export const BRANDS: Brand[] = [
  { name: "NOW Foods", logo: "/media/brands/now-foods.svg", ratio: 3.31 },
  { name: "Solgar", logo: "/media/brands/solgar.svg", ratio: 1.35 },
  { name: "Optimum Nutrition", logo: "/media/brands/optimum-nutrition.svg", ratio: 3.56, tint: LOGO_INK },
  { name: "Life Extension", logo: "/media/brands/life-extension.svg", ratio: 2.63 },
  { name: "Pure Encapsulations", logo: "/media/brands/pure-encapsulations.svg", ratio: 3.33, tint: LOGO_INK },
  { name: "Swanson", logo: "/media/brands/swanson.svg", ratio: 4.6 },
  { name: "BSN", logo: "/media/brands/bsn.svg", ratio: 1.81 },
  { name: "Dymatize", logo: "/media/brands/dymatize.svg", ratio: 5.58, tint: LOGO_INK },
  { name: "MyProtein", logo: "/media/brands/myprotein.svg", ratio: 7.87, tint: LOGO_INK },
  { name: "OstroVit", logo: "/media/brands/ostrovit.svg", ratio: 3.38 },
];

/** Фото банок (WebP с прозрачностью, public/media/bottles) — с официальных сайтов брендов. */
export const BOTTLE_IMAGES = {
  "now-vitamin-d3": { src: "/media/bottles/now-vitamin-d3.webp", alt: "NOW Foods Vitamin D3 5000 IU", w: 312, h: 640 },
  "now-magnesium-citrate": { src: "/media/bottles/now-magnesium-citrate.webp", alt: "NOW Foods Magnesium Citrate", w: 340, h: 640 },
  "solgar-vitamin-c": { src: "/media/bottles/solgar-vitamin-c.webp", alt: "Solgar Vitamin C 1000 mg", w: 340, h: 640 },
  "solgar-vitamin-d3": { src: "/media/bottles/solgar-vitamin-d3.webp", alt: "Solgar Vitamin D3", w: 331, h: 640 },
  "solgar-coq10": { src: "/media/bottles/solgar-coq10.webp", alt: "Solgar CoQ-10", w: 329, h: 640 },
  "triple-zinc": { src: "/media/bottles/ostrovit-triple-zinc.webp", alt: "OstroVit Triple Zinc", w: 334, h: 640 },
  "vitamin-d3": { src: "/media/bottles/ostrovit-vitamin-d3.webp", alt: "OstroVit Vitamin D3 2000 IU", w: 212, h: 406 },
  "marine-collagen": { src: "/media/bottles/ostrovit-marine-collagen.webp", alt: "OstroVit Marine Collagen 200 g", w: 386, h: 405 },
} as const;

export type BottleId = keyof typeof BOTTLE_IMAGES;

/** Тег заявки с объёмом ниже минимального заказа. */
export const TAG_LOW_VOLUME = "low_volume";

/* ─────────── Квиз /b2b/quiz ─────────── */

/** «Кто вы?» — последний вариант уводит на экран отсева розницы. */
export const QUIZ_RETAIL = "Покупаю для себя";
export const QUIZ_ROLES = [
  "Дистрибьютор",
  "Аптечная сеть",
  "Интернет-магазин или селлер маркетплейса",
  QUIZ_RETAIL,
] as const;

/**
 * Категории с формами для заголовка «маржу по [категориям]». label уходит в
 * заявку; en — подпись на английской версии, enShort — для перечисления.
 */
export const QUIZ_CATEGORIES = [
  {
    label: "Спортивное питание", dative: "спортивному питанию", short: "спортпиту",
    en: "Sports nutrition", enShort: "sports nutrition",
  },
  {
    label: "Витамины и минералы", dative: "витаминам и минералам", short: "витаминам",
    en: "Vitamins and minerals", enShort: "vitamins",
  },
  {
    label: "Клинические БАДы", dative: "клиническим БАДам", short: "клиническим БАДам",
    en: "Clinical supplements", enShort: "clinical supplements",
  },
] as const;

/** Для вывода: неразрывный пробел внутри сумм («$5 000» не рвётся на две строки). */
export const keepAmounts = (s: string) => s.replace(/(\d) (\d{3})/g, "$1\u00A0$2");

/**
 * Ответы форм уходят в заявку по-русски (см. lib/b2b/i18n.ts), а на
 * английской версии показываются этими подписями.
 */
const EN_LABELS: Record<string, string> = {
  [VOLUMES[0]]: "Under $5,000",
  [VOLUMES[1]]: "$5,000–20,000",
  [VOLUMES[2]]: "$20,000–50,000",
  [VOLUMES[3]]: "$50,000+",
  [BUSINESS_TYPES[0]]: "Distributor",
  [BUSINESS_TYPES[1]]: "Pharmacy chain",
  [BUSINESS_TYPES[2]]: "Online store or marketplace",
  [BUSINESS_TYPES[3]]: "Other B2B",
  [PLANNING_LAUNCH]: "Planning to launch",
  [QUIZ_ROLES[2]]: "Online store or marketplace seller",
  [QUIZ_RETAIL]: "Buying for myself",
};

/** Подпись ответа на языке страницы; в заявку уходит сам value. */
export function optionLabel(value: string, lang: B2BLang): string {
  if (lang === "ru") return keepAmounts(value);
  return EN_LABELS[value] ?? value;
}
