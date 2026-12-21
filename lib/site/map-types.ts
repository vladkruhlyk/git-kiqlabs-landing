import type { CountryCode } from "@/lib/b2b/countries";

/** Размер и типы карты рынков — без атласа, чтобы клиентский код его не тянул. */
export const MAP_W = 900;
export const MAP_H = 460;

export type MapShape = { d: string; code?: CountryCode };
export type MapPin = { code: CountryCode; x: number; y: number };
