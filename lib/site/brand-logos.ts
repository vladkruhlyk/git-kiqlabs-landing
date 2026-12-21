/**
 * Слаг страницы бренда → логотип из ленты брендов. Без fs, поэтому годится и
 * для клиентских компонентов (мега-меню).
 */
import { BRANDS, type Brand } from "@/lib/b2b/constants";

export const LOGO_NAME: Record<string, string> = {
  "now-foods": "NOW Foods",
  solgar: "Solgar",
  "optimum-nutrition": "Optimum Nutrition",
  "life-extension": "Life Extension",
  "pure-encapsulations": "Pure Encapsulations",
  swanson: "Swanson",
  bsn: "BSN",
  dymatize: "Dymatize",
  myprotein: "MyProtein",
  ostrovit: "OstroVit",
};

export const BRAND_LOGOS: { slug: string; name: string; logo?: Brand }[] = Object.entries(LOGO_NAME).map(([slug, name]) => ({
  slug,
  name,
  logo: BRANDS.find((b) => b.name === name),
}));
