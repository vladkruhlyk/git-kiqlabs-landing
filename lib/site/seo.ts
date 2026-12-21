import type { Metadata } from "next";
import { SITE_NAME, absUrl, href, type Lang } from "./config";

type PageMeta = {
  lang: Lang;
  /** Путь без языкового префикса: "/about". */
  path: string;
  title: string;
  description: string;
  /** Есть ли версия на другом языке (для hreflang). По умолчанию — есть. */
  bilingual?: boolean;
  /** Заголовок без суффикса « — KIQ Labs Global» (главная). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

const OG_IMAGE = {
  url: absUrl("/og"),
  width: 1200,
  height: 630,
  alt: "KIQ Labs Global — B2B distributor of vitamins, supplements and sports nutrition from the US and Europe",
};

/**
 * Метаданные страницы: canonical на kiqlabs.global, hreflang ru/en/x-default,
 * Open Graph и Twitter с картинкой превью /og.
 */
export function pageMetadata(m: PageMeta): Metadata {
  const url = absUrl(href(m.lang, m.path));
  const bilingual = m.bilingual ?? true;
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: bilingual
        ? {
            ru: absUrl(href("ru", m.path)),
            en: absUrl(href("en", m.path)),
            "x-default": absUrl(href("ru", m.path)),
          }
        : undefined,
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: SITE_NAME,
      locale: m.lang === "ru" ? "ru_RU" : "en_US",
      alternateLocale: bilingual ? [m.lang === "ru" ? "en_US" : "ru_RU"] : undefined,
      type: m.type ?? "website",
      images: [OG_IMAGE],
      ...(m.type === "article"
        ? { publishedTime: m.publishedTime, modifiedTime: m.modifiedTime ?? m.publishedTime }
        : {}),
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [OG_IMAGE.url] },
  };
}
