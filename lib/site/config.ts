/**
 * Корпоративный сайт: адреса, языки и общие факты.
 *
 * Канонический адрес — https://kiqlabs.global (домен переезжает на Vercel).
 * Все canonical, hreflang, sitemap и микроразметка строятся от SITE_URL, а
 * proxy.ts закрывает от индексации любые другие хосты (*.vercel.app,
 * localhost), поэтому до переезда в индекс ничего не попадает, а после —
 * включается само.
 */
import type { B2BLang } from "@/lib/b2b/i18n";

export type Lang = B2BLang;
export const LANGS: Lang[] = ["ru", "en"];

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kiqlabs.global").replace(/\/+$/, "");
export const CANONICAL_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "KIQ Labs Global";

/** Путь на нужном языке: href("en", "/about") → "/en/about", href("en", "/") → "/en". */
export function href(lang: Lang, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "ru") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

/** Абсолютный адрес страницы на каноническом домене. */
export function absUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
}

/** Дата последней правки основных страниц (для sitemap и микроразметки). */
export const CONTENT_UPDATED = "2026-12-21";
