import { Check, X } from "lucide-react";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { ProductCluster } from "@/components/b2b/ui/bottles";
import { Card } from "@/components/b2b/ui/card";
import { Section } from "@/components/b2b/ui/chrome";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import { listArticles } from "@/lib/site/articles";
import { siteBrands } from "@/lib/site/brands";
import { href, type Lang } from "@/lib/site/config";
import { clients } from "@/lib/site/content/clients";
import { HOME } from "@/lib/site/content/home";
import { markets } from "@/lib/site/content/markets";
import { ui } from "@/lib/site/i18n";
import { pageMetadata } from "@/lib/site/seo";
import { organizationLd, websiteLd } from "@/lib/site/schema";
import { ArticlesGrid, CtaBand, Eyebrow, FaqSection, PointsGrid, PrimaryCta, RowHeader, SecondaryLink, Steps } from "../blocks";
import { BrandsGrid, MarketsMapBlock } from "../cards";
import { JsonLd } from "../json-ld";

export function homeMetadata(lang: Lang) {
  const t = HOME[lang];
  return pageMetadata({ lang, path: "/", title: t.metaTitle, description: t.metaDescription, absoluteTitle: true });
}

/**
 * Главная как продающая воронка: оффер → доверие (бренды) → выгода (сравнение
 * с трейдером) → кому подходим → как работаем → бренды → рынки → статьи и FAQ
 * → заявка. Один стиль: кремовый фон, белые карточки, синяя главная кнопка.
 */
export function HomePage({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const articles = listArticles(lang).slice(0, 3);
  const L = (ru: string, en: string) => (lang === "en" ? en : ru);

  return (
    <main>
      <JsonLd data={[organizationLd(lang), websiteLd(lang)]} />

      {/* ─── 1. Оффер: текст слева, компактный визуал справа ─── */}
      <Section className="pb-8 pt-10 lg:pb-12 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <Eyebrow>{t.kicker}</Eyebrow>
            <h1 className="b2b-display mt-4 text-balance">{t.heroTitle}</h1>
            <p className="b2b-lead mt-5 max-w-[560px]">{t.heroLead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryCta lang={lang} label={t.ctaPrimary} />
              <SecondaryLink to={href(lang, "/brands")}>{t.allBrands}</SecondaryLink>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--color-hairline)] pt-6">
              {t.trust.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[22px] font-bold leading-[1.2] lg:text-[28px]">{s.value}</dd>
                  <dd className="mt-1 text-[13px] leading-[1.4] text-[var(--color-slate-gray)] lg:text-[14px]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <BlobbedVisual className="mx-auto w-full max-w-[460px]">
            <ProductCluster
              eager
              ids={["solgar-coq10", "vitamin-d3", "solgar-vitamin-d3", "now-magnesium-citrate", "triple-zinc", "solgar-vitamin-c", "now-vitamin-d3"]}
            />
          </BlobbedVisual>
        </div>
      </Section>

      {/* ─── 2. Доверие: бренды ─── */}
      <Section className="py-8 lg:py-10">
        <LogoStrip caption={t.brandsCaption} />
      </Section>

      {/* ─── 3. Выгода: трейдер или напрямую ─── */}
      <Section>
        <RowHeader eyebrow={L("Почему напрямую", "Why direct")} title={t.compareTitle} lead={t.compareLead} />
        <Card className="mt-10 overflow-hidden p-0">
          <div className="hidden grid-cols-[1.1fr_1fr_1fr] border-b border-[var(--color-hairline)] bg-[var(--color-pebble)] px-6 py-4 text-[14px] font-semibold text-[var(--color-slate-gray)] md:grid">
            <span>{t.compareCols.param}</span>
            <span>{t.compareCols.trader}</span>
            <span className="text-[var(--color-signal-blue)]">{t.compareCols.kiq}</span>
          </div>
          <ul className="divide-y divide-[var(--color-hairline)]">
            {t.compare.map((r) => (
              <li key={r.param} className="grid gap-2 px-6 py-5 md:grid-cols-[1.1fr_1fr_1fr] md:items-center md:gap-4">
                <span className="text-[17px] font-semibold">{r.param}</span>
                <span className="flex items-start gap-2 text-[15px] text-[var(--color-slate-gray)]">
                  <X aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--color-mist-gray)]" strokeWidth={2.5} />
                  {r.trader}
                </span>
                <span className="flex items-start gap-2 text-[15px] font-semibold">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--color-signal-blue)]" strokeWidth={2.5} />
                  {r.kiq}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      {/* ─── 4. Кому подходим ─── */}
      <Section>
        <RowHeader eyebrow={L("Клиенты", "Clients")} title={t.clientsTitle} lead={t.clientsLead} />
        <div className="mt-10">
          <PointsGrid
            lang={lang}
            points={clients(lang).map((c) => ({ icon: c.icon, title: c.name, body: c.short, href: href(lang, `/clients/${c.slug}`) }))}
          />
        </div>
      </Section>

      {/* ─── 5. Как работаем ─── */}
      <Section>
        <RowHeader eyebrow={L("Как мы работаем", "How it works")} title={t.processTitle} />
        <Card className="mt-10 p-6 lg:p-10">
          <Steps steps={t.process} />
        </Card>
      </Section>

      {/* ─── 6. Бренды ─── */}
      <Section>
        <RowHeader eyebrow={L("Бренды", "Brands")} title={t.brandsTitle} lead={t.brandsLead} link={{ to: href(lang, "/brands"), label: t.allBrands }} />
        <div className="mt-10">
          <BrandsGrid lang={lang} brands={siteBrands(lang)} />
        </div>
      </Section>

      {/* ─── 7. Рынки ─── */}
      <Section>
        <RowHeader eyebrow={L("Рынки", "Markets")} title={t.marketsTitle} lead={t.marketsLead} link={{ to: href(lang, "/markets"), label: t.allMarkets }} />
        <div className="mt-10">
          <MarketsMapBlock lang={lang} markets={markets(lang)} />
        </div>
      </Section>

      {/* ─── 8. Статьи и FAQ ─── */}
      {articles.length > 0 && (
        <Section>
          <RowHeader eyebrow={L("Статьи", "Insights")} title={t.insightsTitle} lead={t.insightsLead} link={{ to: href(lang, "/insights"), label: ui(lang).allArticles }} />
          <div className="mt-10">
            <ArticlesGrid lang={lang} articles={articles} />
          </div>
        </Section>
      )}

      <FaqSection lang={lang} items={t.faq} title={t.faqTitle} />

      {/* ─── 9. Заявка ─── */}
      <CtaBand lang={lang} />
    </main>
  );
}
