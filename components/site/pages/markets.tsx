import { Card } from "@/components/b2b/ui/card";
import { Section } from "@/components/b2b/ui/chrome";
import { OfficesCard } from "@/components/b2b/landing/offices-card";
import { articlesBySlugs } from "@/lib/site/articles";
import { href, type Lang } from "@/lib/site/config";
import { MARKETS_INDEX, markets, type Market } from "@/lib/site/content/markets";
import { services } from "@/lib/site/content/services";
import { pageMetadata } from "@/lib/site/seo";
import { itemListLd } from "@/lib/site/schema";
import { ArticlesGrid, CtaBand, FaqSection, PageHero, PointsGrid, PrimaryCta, RowHeader } from "../blocks";
import { MarketsGrid, MarketsMapBlock } from "../cards";
import { JsonLd } from "../json-ld";

export function marketsMetadata(lang: Lang) {
  const t = MARKETS_INDEX[lang];
  return pageMetadata({ lang, path: "/markets", title: t.metaTitle, description: t.metaDescription });
}

export function MarketsIndexPage({ lang }: { lang: Lang }) {
  const t = MARKETS_INDEX[lang];
  const list = markets(lang);
  return (
    <main>
      <JsonLd data={itemListLd(lang, list.map((m) => ({ name: m.name, path: `/markets/${m.slug}` })))} />
      <PageHero lang={lang} crumbs={[{ name: t.kicker, path: "/markets" }]} kicker={t.kicker} title={t.title} lead={t.lead} actions={<PrimaryCta lang={lang} />} />
      <Section className="pt-0 lg:pt-0">
        <MarketsMapBlock lang={lang} markets={list} />
      </Section>
      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="b2b-h2 text-balance">{lang === "en" ? "Offices and warehouses" : "Офисы и склады"}</h2>
            <p className="b2b-lead mt-4">
              {lang === "en"
                ? "Offices in Chicago, Warsaw and Dubai. We ship from our US and EU warehouses in 14–28 days from payment."
                : "Офисы в Чикаго, Варшаве и Дубае. Отгружаем со складов в США и ЕС за 14–28 дней с момента оплаты."}
            </p>
          </div>
          <OfficesCard lang={lang} />
        </div>
      </Section>
      <CtaBand lang={lang} />
    </main>
  );
}

export function marketMetadata(lang: Lang, m: Market) {
  return pageMetadata({ lang, path: `/markets/${m.slug}`, title: m.metaTitle, description: m.metaDescription });
}

export function MarketPage({ lang, m }: { lang: Lang; m: Market }) {
  const t = MARKETS_INDEX[lang];
  const related = articlesBySlugs(lang, m.articles);
  const wholesale = services(lang).find((s) => s.slug === "wholesale");
  const supply = wholesale?.sections[0];
  return (
    <main>
      <PageHero
        lang={lang}
        crumbs={[
          { name: t.kicker, path: "/markets" },
          { name: m.name, path: `/markets/${m.slug}` },
        ]}
        kicker={`${m.flag} ${m.name}`}
        title={m.title}
        lead={m.lead}
        actions={<PrimaryCta lang={lang} />}
        visual={
          <Card className="mx-auto w-full max-w-[460px] p-0">
            <dl className="divide-y divide-[var(--color-hairline)]">
              {m.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                  <dt className="text-[14px] text-[var(--color-slate-gray)]">{f.label}</dt>
                  <dd className="text-right text-[16px] font-semibold leading-[1.4]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        }
      />

      <Section className="pt-0 lg:pt-0">
        <Card className="p-8 lg:p-12">
          <h2 className="b2b-h2 text-balance">{m.importTitle}</h2>
          <p className="b2b-lead mt-4 max-w-[820px]">{m.importNote}</p>
        </Card>
      </Section>

      {supply && (
        <Section>
          <RowHeader title={supply.title} lead={supply.intro} link={{ to: href(lang, "/services/wholesale"), label: wholesale!.name }} />
          <div className="mt-10">
            <PointsGrid points={supply.points} />
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <RowHeader title={lang === "en" ? "Read before importing" : "Что почитать перед ввозом"} />
          <div className="mt-10">
            <ArticlesGrid lang={lang} articles={related} />
          </div>
        </Section>
      )}

      <FaqSection lang={lang} items={m.faq} />

      <Section>
        <RowHeader title={lang === "en" ? "Other markets" : "Другие рынки"} link={{ to: href(lang, "/markets"), label: t.kicker }} />
        <div className="mt-10">
          <MarketsGrid lang={lang} markets={markets(lang).filter((x) => x.slug !== m.slug)} />
        </div>
      </Section>

      <CtaBand lang={lang} />
    </main>
  );
}
