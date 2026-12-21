/**
 * Все корпоративные страницы — для sitemap.xml и llms.txt.
 * Страницы под рекламу (/b2b, /quiz, гео-лендинги) сюда не входят: они noindex.
 */
import { articleSlugs, listArticles } from "./articles";
import { BRAND_SLUGS } from "./brands";
import { CONTENT_UPDATED, type Lang } from "./config";
import { clients } from "./content/clients";
import { MARKET_SLUGS } from "./content/markets";
import { services } from "./content/services";

export type SiteRoute = { path: string; langs: Lang[]; updated: string; priority: number };

export function siteRoutes(): SiteRoute[] {
  const both: Lang[] = ["ru", "en"];
  const page = (path: string, priority: number): SiteRoute => ({ path, langs: both, updated: CONTENT_UPDATED, priority });
  const ruArticles = new Set(articleSlugs("ru"));
  const enArticles = new Set(articleSlugs("en"));
  return [
    page("/", 1),
    page("/about", 0.8),
    page("/services", 0.8),
    ...services("ru").map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/clients", 0.7),
    ...clients("ru").map((c) => page(`/clients/${c.slug}`, 0.8)),
    page("/brands", 0.8),
    ...BRAND_SLUGS.map((s) => page(`/brands/${s}`, 0.7)),
    page("/markets", 0.8),
    ...MARKET_SLUGS.map((s) => page(`/markets/${s}`, 0.8)),
    page("/insights", 0.7),
    ...listArticles("ru").map((a) => ({
      path: `/insights/${a.slug}`,
      langs: both.filter((l) => (l === "ru" ? ruArticles : enArticles).has(a.slug)),
      updated: a.updated,
      priority: 0.7,
    })),
    page("/contacts", 0.6),
    page("/privacy", 0.2),
  ];
}
