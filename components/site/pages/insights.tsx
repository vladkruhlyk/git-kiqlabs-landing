import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge, Card } from "@/components/b2b/ui/card";
import { Container, Section } from "@/components/b2b/ui/chrome";
import { Accordion } from "@/components/b2b/ui/accordion";
import { articlesBySlugs, listArticles, type Article, type ArticleCategory } from "@/lib/site/articles";
import { href, type Lang } from "@/lib/site/config";
import { INSIGHTS_INDEX } from "@/lib/site/content/pages";
import { ui } from "@/lib/site/i18n";
import { pageMetadata } from "@/lib/site/seo";
import { articleLd, faqLd } from "@/lib/site/schema";
import { ArticlesGrid, Breadcrumbs, CtaBand, PageHero, RowHeader, formatDate } from "../blocks";
import { JsonLd } from "../json-ld";

export function insightsMetadata(lang: Lang) {
  const t = INSIGHTS_INDEX[lang];
  return pageMetadata({ lang, path: "/insights", title: t.metaTitle, description: t.metaDescription });
}

const ORDER: ArticleCategory[] = ["import", "sourcing", "products", "sales", "economics"];

export function InsightsIndexPage({ lang }: { lang: Lang }) {
  const t = INSIGHTS_INDEX[lang];
  const all = listArticles(lang);
  return (
    <main>
      <PageHero lang={lang} crumbs={[{ name: t.kicker, path: "/insights" }]} kicker={t.kicker} title={t.title} lead={t.lead} />
      {ORDER.map((cat) => {
        const items = all.filter((a) => a.category === cat);
        if (items.length === 0) return null;
        return (
          <Section key={cat} className="pt-0 lg:pt-0">
            <RowHeader title={t.categories[cat]} />
            <div className="mt-8">
              <ArticlesGrid lang={lang} articles={items} />
            </div>
          </Section>
        );
      })}
      <CtaBand lang={lang} />
    </main>
  );
}

export function articleMetadata(a: Article) {
  return pageMetadata({
    lang: a.lang,
    path: `/insights/${a.slug}`,
    title: a.title,
    description: a.description,
    bilingual: a.langs.length > 1,
    type: "article",
    publishedTime: a.date,
    modifiedTime: a.updated,
  });
}

export function ArticlePage({ a }: { a: Article }) {
  const lang = a.lang;
  const t = ui(lang);
  const idx = INSIGHTS_INDEX[lang];
  const related = articlesBySlugs(
    lang,
    a.related.length > 0 ? a.related : listArticles(lang).filter((x) => x.slug !== a.slug && x.category === a.category).map((x) => x.slug),
  )
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3);

  return (
    <main>
      <JsonLd data={articleLd(lang, { title: a.title, description: a.description, path: `/insights/${a.slug}`, date: a.date, updated: a.updated })} />
      {a.faq.length > 0 && <JsonLd data={faqLd(a.faq)} />}

      <article>
        <Container className="pt-6 lg:pt-8">
          <Breadcrumbs
            lang={lang}
            crumbs={[
              { name: idx.kicker, path: "/insights" },
              { name: a.title, path: `/insights/${a.slug}` },
            ]}
          />
        </Container>

        <Container className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,820px)_260px] lg:items-start lg:justify-between">
          <div className="w-full min-w-0">
            <header className="mb-10">
              <Badge size="md">{idx.categories[a.category]}</Badge>
              <h1 className="b2b-h2 mt-5 text-balance lg:text-[50px]">{a.title}</h1>
              <p className="mt-5 text-[14px] text-[var(--color-slate-gray)]">
                {a.updated !== a.date ? `${t.updated} ${formatDate(lang, a.updated)}` : `${t.published} ${formatDate(lang, a.date)}`} ·{" "}
                {a.readingMinutes} {t.minRead}
              </p>
            </header>
            {a.summary.length > 0 && (
              <Card className="mb-10 border-[var(--color-badge-fill)] bg-[var(--color-badge-fill)]/40 p-6 lg:p-8">
                <h2 className="text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-deep-cobalt)]">{t.inShort}</h2>
                <ul className="mt-4 space-y-3">
                  {a.summary.map((s) => (
                    <li key={s} className="flex gap-3 text-[17px] leading-[1.5]">
                      <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[var(--color-signal-blue)]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            <div className="site-prose" dangerouslySetInnerHTML={{ __html: a.html }} />

            {a.faq.length > 0 && (
              <section className="mt-14">
                <h2 className="b2b-h2">{t.faq}</h2>
                <div className="mt-6">
                  <Accordion items={a.faq} />
                </div>
              </section>
            )}

            {a.sources.length > 0 && (
              <section className="mt-14">
                <h2 className="text-[20px] font-semibold">{t.sources}</h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-[1.5] text-[var(--color-slate-gray)]">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-baseline gap-1 hover:text-[var(--color-signal-blue)]">
                        {s.title}
                        <ExternalLink aria-hidden className="size-3 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          {a.toc.length > 2 && (
            <aside className="sticky top-24 hidden pt-2 lg:block">
              <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--color-slate-gray)]">{t.contents}</div>
              <ol className="mt-4 space-y-2.5 border-l border-[var(--color-hairline)]">
                {a.toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 text-[14px] leading-[1.4] text-[var(--color-slate-gray)] hover:border-[var(--color-signal-blue)] hover:text-[var(--color-ink-navy)]">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
              <Link href={`${href(lang, "/contacts")}#form`} className="mt-8 block rounded-[16px] bg-[var(--color-ink-navy)] p-5 text-[var(--color-paper)]">
                <span className="block text-[16px] font-semibold leading-[1.4]">{t.ctaBand.title}</span>
                <span className="mt-3 inline-block text-[14px] font-semibold text-[var(--color-sky-cyan)]">{t.ctaBand.button} →</span>
              </Link>
            </aside>
          )}
        </Container>
      </article>

      {related.length > 0 && (
        <Section>
          <RowHeader title={t.related} link={{ to: href(lang, "/insights"), label: t.allArticles }} />
          <div className="mt-8">
            <ArticlesGrid lang={lang} articles={related} />
          </div>
        </Section>
      )}

      <CtaBand lang={lang} />
    </main>
  );
}
