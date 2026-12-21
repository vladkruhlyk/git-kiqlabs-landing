/**
 * Статьи раздела /insights. Лежат в content/articles/<slug>/:
 *   meta.json — заголовок, описание, «Коротко», FAQ, источники (по языкам);
 *   ru.md / en.md — текст в Markdown.
 * Читаются при сборке (страницы статичные), формат — content/ARTICLE_SPEC.md.
 */
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { Lang } from "./config";
import type { QA } from "./content/types";

const DIR = path.join(process.cwd(), "content", "articles");

export type ArticleCategory = "import" | "sourcing" | "products" | "sales" | "economics";

type LangMeta = { title: string; description: string; summary: string[]; faq: QA[] };

type MetaFile = {
  slug: string;
  category: ArticleCategory;
  date: string;
  updated?: string;
  ru?: LangMeta;
  en?: LangMeta;
  sources: { title: string; url: string }[];
  related?: string[];
};

export type ArticleSummary = {
  slug: string;
  category: ArticleCategory;
  date: string;
  updated: string;
  /** Язык текста: для английской ленты статья может быть только на русском. */
  lang: Lang;
  title: string;
  description: string;
  readingMinutes: number;
};

export type Article = ArticleSummary &
  LangMeta & {
    html: string;
    toc: { id: string; text: string }[];
    sources: MetaFile["sources"];
    related: string[];
    /** Языки, на которых статья есть. */
    langs: Lang[];
  };

function readMeta(slug: string): MetaFile | undefined {
  try {
    return JSON.parse(fs.readFileSync(path.join(DIR, slug, "meta.json"), "utf8")) as MetaFile;
  } catch {
    return undefined;
  }
}

function readBody(slug: string, lang: Lang): string | undefined {
  try {
    return fs.readFileSync(path.join(DIR, slug, `${lang}.md`), "utf8");
  } catch {
    return undefined;
  }
}

function langsOf(slug: string, meta: MetaFile): Lang[] {
  return (["ru", "en"] as const).filter((l) => meta[l] && readBody(slug, l) !== undefined);
}

const stripTags = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/**
 * Markdown → HTML: якоря у H2 (оглавление), обёртка таблиц для прокрутки на
 * мобиле, внешние ссылки — в новой вкладке.
 */
function render(md: string): { html: string; toc: Article["toc"] } {
  const toc: Article["toc"] = [];
  let html = marked.parse(md, { async: false, gfm: true }) as string;
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const id = `section-${toc.length + 1}`;
    toc.push({ id, text: stripTags(inner) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  html = html
    .replace(/<table>/g, '<div class="prose-table"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  return { html, toc };
}

function minutes(md: string): number {
  const words = md.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 180));
}

export function articleSlugs(lang?: Lang): string[] {
  let slugs: string[] = [];
  try {
    slugs = fs.readdirSync(DIR).filter((d) => fs.existsSync(path.join(DIR, d, "meta.json")));
  } catch {
    return [];
  }
  if (!lang) return slugs;
  return slugs.filter((s) => {
    const m = readMeta(s);
    return !!m && langsOf(s, m).includes(lang);
  });
}

/** Статья на языке lang; если её нет на этом языке — undefined. */
export function getArticle(slug: string, lang: Lang): Article | undefined {
  const meta = readMeta(slug);
  const body = readBody(slug, lang);
  const t = meta?.[lang];
  if (!meta || !body || !t) return undefined;
  const { html, toc } = render(body);
  return {
    slug,
    category: meta.category,
    date: meta.date,
    updated: meta.updated ?? meta.date,
    lang,
    ...t,
    readingMinutes: minutes(body),
    html,
    toc,
    sources: meta.sources ?? [],
    related: meta.related ?? [],
    langs: langsOf(slug, meta),
  };
}

/**
 * Лента статей. Для английской ленты добавляются статьи, которых ещё нет на
 * английском, — с пометкой языка (lang: "ru"), ссылкой на русскую версию.
 */
export function listArticles(lang: Lang): ArticleSummary[] {
  const out: ArticleSummary[] = [];
  for (const slug of articleSlugs()) {
    const meta = readMeta(slug);
    if (!meta) continue;
    const available = langsOf(slug, meta);
    const use: Lang | undefined = available.includes(lang) ? lang : available[0];
    if (!use) continue;
    const t = meta[use]!;
    out.push({
      slug,
      category: meta.category,
      date: meta.date,
      updated: meta.updated ?? meta.date,
      lang: use,
      title: t.title,
      description: t.description,
      readingMinutes: minutes(readBody(slug, use) ?? ""),
    });
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function articlesBySlugs(lang: Lang, slugs: string[]): ArticleSummary[] {
  const all = listArticles(lang);
  return slugs.map((s) => all.find((a) => a.slug === s)).filter((a): a is ArticleSummary => !!a);
}
