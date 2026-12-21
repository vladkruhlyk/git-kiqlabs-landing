import { AttributionCapture } from "@/components/b2b/attribution-capture";
import { listArticles } from "@/lib/site/articles";
import { href, type Lang } from "@/lib/site/config";
import { manrope } from "./fonts";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Каркас корпоративных страниц: токены дизайн-системы (.b2b), шапка, подвал. */
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  // Свежая статья — в карточку «Новое» мега-меню.
  const latest = listArticles(lang)[0];
  const featured = latest ? { title: latest.title, href: href(latest.lang, `/insights/${latest.slug}`) } : undefined;
  return (
    <div className={`${manrope.variable} b2b site flex min-h-screen flex-col`}>
      <AttributionCapture />
      <SiteHeader lang={lang} featured={featured} />
      <div className="flex-1">{children}</div>
      <SiteFooter lang={lang} />
    </div>
  );
}
