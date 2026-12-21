/**
 * Бренды для /brands: проверенные факты и описания из content/brands/brands.json,
 * логотипы — из ленты брендов (lib/b2b/constants).
 */
import fs from "node:fs";
import path from "node:path";
import { BRANDS, type Brand } from "@/lib/b2b/constants";
import type { Lang } from "./config";

type L = { ru: string; en: string };

type BrandFile = {
  slug: string;
  name: string;
  country: L | null;
  hq: L | null;
  founded: number | null;
  parent: L | null;
  website: string | null;
  categories: { ru: string[]; en: string[] };
  description: L;
  sources: { title: string; url: string }[];
};

/** Слаг страницы → имя в ленте логотипов. */
const LOGO_NAME: Record<string, string> = {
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

export const BRAND_SLUGS = Object.keys(LOGO_NAME);

export type SiteBrand = {
  slug: string;
  name: string;
  logo?: Brand;
  country?: string;
  hq?: string;
  founded?: number;
  parent?: string;
  website?: string;
  categories: string[];
  description?: string;
  sources: BrandFile["sources"];
};

function readFile(): BrandFile[] {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "brands", "brands.json"), "utf8")) as BrandFile[];
  } catch {
    return [];
  }
}

export function siteBrands(lang: Lang): SiteBrand[] {
  const file = readFile();
  return BRAND_SLUGS.map((slug) => {
    const f = file.find((b) => b.slug === slug);
    const logo = BRANDS.find((b) => b.name === LOGO_NAME[slug]);
    return {
      slug,
      name: f?.name ?? LOGO_NAME[slug],
      logo,
      country: f?.country?.[lang],
      hq: f?.hq?.[lang],
      founded: f?.founded ?? undefined,
      parent: f?.parent?.[lang] ?? undefined,
      website: f?.website ?? undefined,
      categories: f?.categories?.[lang] ?? [],
      description: f?.description?.[lang],
      sources: f?.sources ?? [],
    };
  });
}

export function siteBrand(lang: Lang, slug: string): SiteBrand | undefined {
  return siteBrands(lang).find((b) => b.slug === slug);
}
