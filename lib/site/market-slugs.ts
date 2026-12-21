import type { CountryCode } from "@/lib/b2b/countries";

/** Код страны → слаг страницы рынка (/markets/<слаг>). */
export const MARKET_SLUG_BY_CODE: Record<CountryCode, string> = {
  kz: "kazakhstan",
  uz: "uzbekistan",
  tj: "tajikistan",
  kg: "kyrgyzstan",
  az: "azerbaijan",
  ge: "georgia",
  am: "armenia",
  mn: "mongolia",
  ae: "uae",
};
