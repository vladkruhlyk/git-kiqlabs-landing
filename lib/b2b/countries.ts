/**
 * Страны поставки для ветки /b2b: падежи для подстановки в тексты, телефонные
 * коды и маски, часовые пояса для слотов звонка, рынок и тексты досье.
 * Параметр ?country=kz|uz|… на квизе и гайде берёт данные отсюда.
 */

import type { B2BLang } from "./i18n";

export const COUNTRY_CODES = ["kz", "uz", "tj", "kg", "az", "ge", "am", "mn", "ae"] as const;
export type CountryCode = (typeof COUNTRY_CODES)[number];

export type B2BCountry = {
  code: CountryCode;
  /** Флаг-эмодзи для списков стран и кодов телефона. */
  flag: string;
  /** Именительный: «Казахстан». */
  name: string;
  /** Винительный для «в …»: «в Казахстан». */
  acc: string;
  /** Родительный для «для …»: «для Казахстана». */
  gen: string;
  dial: string;
  /** Маска национального номера, X — цифра. */
  mask: string;
  tz: string;
  /** Союз/таможенная зона, если есть. */
  union?: string;
  /** Маркетплейс для текстов гайда («селлеров Kaspi»). */
  marketplace?: string;
  /** Пункты экрана «досье уже готово» в квизе. Без них — общий список. */
  dossier?: string[];
  /** Тексты для английской версии (/en/b2b). */
  en: {
    /** «Kazakhstan», «UAE». */
    name: string;
    /** Внутри фразы: «to Kazakhstan», «for the UAE». */
    ref: string;
    union?: string;
    marketplace?: string;
    dossier?: string[];
  };
};

export const COUNTRIES: Record<CountryCode, B2BCountry> = {
  kz: {
    code: "kz", flag: "🇰🇿", name: "Казахстан", acc: "Казахстан", gen: "Казахстана",
    dial: "+7", mask: "XXX XXX XX XX", tz: "Asia/Almaty",
    union: "ЕАЭС", marketplace: "Kaspi",
    dossier: [
      "Сертификация ЕАЭС",
      "Таможенное сопровождение",
      "Оплата в тенге",
      "Отгрузка 14–28 дней",
    ],
    en: {
      name: "Kazakhstan", ref: "Kazakhstan", union: "EAEU", marketplace: "Kaspi",
      dossier: ["EAEU certification", "Customs support", "Payment in KZT", "Shipping in 14–28 days"],
    },
  },
  uz: {
    code: "uz", flag: "🇺🇿", name: "Узбекистан", acc: "Узбекистан", gen: "Узбекистана",
    dial: "+998", mask: "XX XXX XX XX", tz: "Asia/Tashkent",
    marketplace: "Uzum",
    dossier: [
      "Регистрационное досье под требования Узбекистана",
      "Таможенное сопровождение",
      "Оплата в сумах",
      "Отгрузка 14–28 дней",
    ],
    en: {
      name: "Uzbekistan", ref: "Uzbekistan", marketplace: "Uzum",
      dossier: [
        "Registration dossier for Uzbekistan's requirements",
        "Customs support",
        "Payment in UZS",
        "Shipping in 14–28 days",
      ],
    },
  },
  tj: {
    code: "tj", flag: "🇹🇯", name: "Таджикистан", acc: "Таджикистан", gen: "Таджикистана",
    dial: "+992", mask: "XX XXX XXXX", tz: "Asia/Dushanbe",
    en: { name: "Tajikistan", ref: "Tajikistan" },
  },
  kg: {
    code: "kg", flag: "🇰🇬", name: "Кыргызстан", acc: "Кыргызстан", gen: "Кыргызстана",
    dial: "+996", mask: "XXX XXX XXX", tz: "Asia/Bishkek",
    union: "ЕАЭС",
    dossier: [
      "Сертификация ЕАЭС",
      "Таможенное сопровождение",
      "Отгрузка 14–28 дней",
    ],
    en: {
      name: "Kyrgyzstan", ref: "Kyrgyzstan", union: "EAEU",
      dossier: ["EAEU certification", "Customs support", "Shipping in 14–28 days"],
    },
  },
  az: {
    code: "az", flag: "🇦🇿", name: "Азербайджан", acc: "Азербайджан", gen: "Азербайджана",
    dial: "+994", mask: "XX XXX XX XX", tz: "Asia/Baku",
    en: { name: "Azerbaijan", ref: "Azerbaijan" },
  },
  ge: {
    code: "ge", flag: "🇬🇪", name: "Грузия", acc: "Грузию", gen: "Грузии",
    dial: "+995", mask: "XXX XX XX XX", tz: "Asia/Tbilisi",
    en: { name: "Georgia", ref: "Georgia" },
  },
  am: {
    code: "am", flag: "🇦🇲", name: "Армения", acc: "Армению", gen: "Армении",
    dial: "+374", mask: "XX XXX XXX", tz: "Asia/Yerevan",
    union: "ЕАЭС",
    dossier: [
      "Сертификация ЕАЭС",
      "Таможенное сопровождение",
      "Отгрузка 14–28 дней",
    ],
    en: {
      name: "Armenia", ref: "Armenia", union: "EAEU",
      dossier: ["EAEU certification", "Customs support", "Shipping in 14–28 days"],
    },
  },
  mn: {
    code: "mn", flag: "🇲🇳", name: "Монголия", acc: "Монголию", gen: "Монголии",
    dial: "+976", mask: "XXXX XXXX", tz: "Asia/Ulaanbaatar",
    en: { name: "Mongolia", ref: "Mongolia" },
  },
  ae: {
    code: "ae", flag: "🇦🇪", name: "ОАЭ", acc: "ОАЭ", gen: "ОАЭ",
    dial: "+971", mask: "XX XXX XXXX", tz: "Asia/Dubai",
    marketplace: "Noon и Amazon",
    en: { name: "UAE", ref: "the UAE", marketplace: "Noon and Amazon" },
  },
};

export const COUNTRY_LIST: B2BCountry[] = COUNTRY_CODES.map((c) => COUNTRIES[c]);

/** Общий список досье для стран без своего текста. */
export const GENERAL_DOSSIER: Record<B2BLang, string[]> = {
  ru: [
    "Сертификаты анализа (CoA) на каждую партию",
    "Регистрационное досье под требования рынка",
    "Таможенное сопровождение",
    "Отгрузка 14–28 дней",
  ],
  en: [
    "Certificates of analysis (CoA) for every batch",
    "Registration dossier for your market's requirements",
    "Customs support",
    "Shipping in 14–28 days",
  ],
};

/** Название страны на языке страницы (в заявку всегда уходит русское name). */
export function countryName(c: B2BCountry, lang: B2BLang): string {
  return lang === "en" ? c.en.name : c.name;
}

/** Страна из ?country=…; неизвестный код — undefined. */
export function parseCountry(value: string | null | undefined): B2BCountry | undefined {
  if (!value) return undefined;
  const code = value.trim().toLowerCase();
  return (COUNTRY_CODES as readonly string[]).includes(code)
    ? COUNTRIES[code as CountryCode]
    : undefined;
}

/** Сколько цифр в национальном номере по маске. */
export function phoneLength(country: B2BCountry): number {
  return country.mask.replace(/[^X]/g, "").length;
}

/** Флаг для варианта «Другая страна». */
export const OTHER_FLAG = "🌍";

// Часовые пояса стран поставки (включая дополнительные зоны внутри страны).
const TZ_TO_COUNTRY: Record<string, CountryCode> = {
  "Asia/Almaty": "kz", "Asia/Qostanay": "kz", "Asia/Aqtobe": "kz", "Asia/Aqtau": "kz",
  "Asia/Atyrau": "kz", "Asia/Oral": "kz", "Asia/Qyzylorda": "kz",
  "Asia/Tashkent": "uz", "Asia/Samarkand": "uz",
  "Asia/Dushanbe": "tj",
  "Asia/Bishkek": "kg",
  "Asia/Baku": "az",
  "Asia/Tbilisi": "ge",
  "Asia/Yerevan": "am",
  "Asia/Ulaanbaatar": "mn", "Asia/Hovd": "mn", "Asia/Choibalsan": "mn",
  "Asia/Dubai": "ae",
};

/**
 * Страна посетителя по часовому поясу браузера (только на клиенте).
 * Нужна, чтобы код телефона не был по умолчанию одной и той же страной.
 */
export function detectCountry(): CountryCode | undefined {
  try {
    return TZ_TO_COUNTRY[Intl.DateTimeFormat().resolvedOptions().timeZone];
  } catch {
    return undefined;
  }
}
