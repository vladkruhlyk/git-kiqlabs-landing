import { Section } from "@/components/b2b/ui/chrome";
import { articlesBySlugs } from "@/lib/site/articles";
import { href, type Lang } from "@/lib/site/config";
import { CLIENTS_INDEX, clients } from "@/lib/site/content/clients";
import { SERVICES_INDEX, services } from "@/lib/site/content/services";
import type { TopicPage as Topic } from "@/lib/site/content/types";
import { ui } from "@/lib/site/i18n";
import { pageMetadata } from "@/lib/site/seo";
import { serviceLd } from "@/lib/site/schema";
import { ArticlesGrid, CtaBand, FaqSection, PageHero, PointsGrid, PrimaryCta, RowHeader, Steps } from "../blocks";
import { JsonLd } from "../json-ld";

/**
 * Страницы услуг (/services/*) и сегментов клиентов (/clients/*): один шаблон.
 * Секция без иконок, где пункты пронумерованы «1. …», выводится шагами.
 */

type Kind = "services" | "clients";

const SECTION = { services: SERVICES_INDEX, clients: CLIENTS_INDEX } as const;
const LIST = { services, clients } as const;

export function topicMetadata(lang: Lang, kind: Kind, page: Topic) {
  return pageMetadata({ lang, path: `/${kind}/${page.slug}`, title: page.metaTitle, description: page.metaDescription });
}

export function TopicPage({ lang, kind, page }: { lang: Lang; kind: Kind; page: Topic }) {
  const parent = SECTION[kind][lang];
  const related = articlesBySlugs(lang, page.articles ?? []);
  const others = LIST[kind](lang).filter((p) => p.slug !== page.slug);
  return (
    <main>
      {kind === "services" && (
        <JsonLd data={serviceLd(lang, { name: page.name, description: page.metaDescription, path: `/services/${page.slug}` })} />
      )}
      <PageHero
        lang={lang}
        crumbs={[
          { name: parent.kicker, path: `/${kind}` },
          { name: page.name, path: `/${kind}/${page.slug}` },
        ]}
        kicker={page.kicker}
        title={page.title}
        lead={page.lead}
        highlights={page.highlights}
        actions={<PrimaryCta lang={lang} />}
      />

      {page.sections.map((s) => {
        const isSteps = s.points.every((p) => /^\d+\.\s/.test(p.title));
        return (
          <Section key={s.title}>
            <RowHeader title={s.title} lead={s.intro} />
            <div className="mt-10">
              {isSteps ? (
                <Steps steps={s.points} />
              ) : (
                <PointsGrid cols={s.points.length === 4 ? 4 : s.points.length === 2 ? 2 : 3} points={s.points} />
              )}
            </div>
          </Section>
        );
      })}

      {related.length > 0 && (
        <Section>
          <RowHeader
            title={lang === "en" ? "Useful reading" : "Полезно прочитать"}
            link={{ to: href(lang, "/insights"), label: ui(lang).allArticles }}
          />
          <div className="mt-10">
            <ArticlesGrid lang={lang} articles={related.slice(0, 3)} />
          </div>
        </Section>
      )}

      <FaqSection lang={lang} items={page.faq} />

      <Section>
        <RowHeader title={kind === "services" ? (lang === "en" ? "Other services" : "Другие услуги") : lang === "en" ? "Other clients" : "Другим клиентам"} />
        <div className="mt-10">
          <PointsGrid
            cols={2}
            lang={lang}
            points={others.map((o) => ({ icon: o.icon, title: o.name, body: o.short, href: href(lang, `/${kind}/${o.slug}`) }))}
          />
        </div>
      </Section>

      <CtaBand lang={lang} />
    </main>
  );
}

export function topicIndexMetadata(lang: Lang, kind: Kind) {
  const t = SECTION[kind][lang];
  return pageMetadata({ lang, path: `/${kind}`, title: t.metaTitle, description: t.metaDescription });
}

export function TopicIndexPage({ lang, kind }: { lang: Lang; kind: Kind }) {
  const t = SECTION[kind][lang];
  return (
    <main>
      <PageHero lang={lang} crumbs={[{ name: t.kicker, path: `/${kind}` }]} kicker={t.kicker} title={t.title} lead={t.lead} actions={<PrimaryCta lang={lang} />} />
      <Section className="pt-0 lg:pt-0">
        <PointsGrid
          lang={lang}
          points={LIST[kind](lang).map((p) => ({ icon: p.icon, title: p.name, body: p.short, href: href(lang, `/${kind}/${p.slug}`) }))}
        />
      </Section>
      <CtaBand lang={lang} />
    </main>
  );
}
