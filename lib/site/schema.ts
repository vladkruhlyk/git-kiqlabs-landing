/**
 * Микроразметка schema.org (JSON-LD). Её читают Google, Яндекс и ИИ-поисковики:
 * кто мы, чем занимаемся, где работаем, как связаться.
 */
import { EMAIL, PHONE } from "@/lib/b2b/constants";
import { COUNTRY_LIST } from "@/lib/b2b/countries";
import { SITE_NAME, SITE_URL, absUrl, href, type Lang } from "./config";

type Json = Record<string, unknown>;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA = COUNTRY_LIST.map((c) => ({ "@type": "Country", name: c.en.name }));

const DESCRIPTION: Record<Lang, string> = {
  ru: "Международный B2B-дистрибьютор витаминов, БАДов и спортивного питания из США и Европы. Прямые контракты с производителями, 29+ брендов, поставки в Центральную Азию, на Кавказ, в Монголию и ОАЭ. Только опт.",
  en: "International B2B distributor of vitamins, dietary supplements and sports nutrition from the US and Europe. Direct contracts with manufacturers, 29+ brands, supply to Central Asia, the Caucasus, Mongolia and the UAE. Wholesale only.",
};

export function organizationLd(lang: Lang): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "KIQ Labs",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: absUrl("/media/logo-dark.webp"), width: 835, height: 562 },
    description: DESCRIPTION[lang],
    email: EMAIL,
    telephone: PHONE.replace(/[^\d+]/g, ""),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: PHONE.replace(/[^\d+]/g, ""),
        email: EMAIL,
        availableLanguage: ["Russian", "English"],
        areaServed: COUNTRY_LIST.map((c) => c.code.toUpperCase()),
      },
    ],
    location: [
      { "@type": "Place", name: "Chicago office", address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" } },
      { "@type": "Place", name: "Warsaw office", address: { "@type": "PostalAddress", addressLocality: "Warsaw", addressCountry: "PL" } },
      { "@type": "Place", name: "Dubai office", address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } },
    ],
    areaServed: AREA,
    knowsAbout: [
      "Wholesale distribution of dietary supplements",
      "Vitamins and minerals",
      "Sports nutrition",
      "Import of dietary supplements to Central Asia",
      "EAEU state registration of dietary supplements",
    ],
  };
}

export function websiteLd(lang: Lang): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: lang === "ru" ? "ru-RU" : "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(lang: Lang, crumbs: Crumb[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(href(lang, c.path)),
    })),
  };
}

export function faqLd(items: readonly { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function serviceLd(lang: Lang, s: { name: string; description: string; path: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: absUrl(href(lang, s.path)),
    provider: { "@id": ORG_ID },
    areaServed: AREA,
    serviceType: s.name,
  };
}

export function articleLd(
  lang: Lang,
  a: { title: string; description: string; path: string; date: string; updated?: string; inLanguage?: Lang },
): Json {
  const url = absUrl(href(lang, a.path));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    inLanguage: (a.inLanguage ?? lang) === "ru" ? "ru-RU" : "en-US",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: absUrl("/media/logo-dark.webp"),
  };
}

export function itemListLd(lang: Lang, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absUrl(href(lang, it.path)),
    })),
  };
}
