import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ProductCluster } from "@/components/b2b/ui/bottles";
import { buttonClass } from "@/components/b2b/ui/button";
import { Container, Section } from "@/components/b2b/ui/chrome";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import { listArticles } from "@/lib/site/articles";
import { siteBrands } from "@/lib/site/brands";
import { href, type Lang } from "@/lib/site/config";
import { clients } from "@/lib/site/content/clients";
import { HOME } from "@/lib/site/content/home";
import { markets } from "@/lib/site/content/markets";
import { services } from "@/lib/site/content/services";
import { ui } from "@/lib/site/i18n";
import { pageMetadata } from "@/lib/site/seo";
import { organizationLd, websiteLd } from "@/lib/site/schema";
import { ArticlesGrid, CtaBand, Eyebrow, FaqSection, PointsGrid, PrimaryCta, RowHeader } from "../blocks";
import { BrandsGrid, MarketsMapBlock } from "../cards";
import { IconTile } from "../icons";
import { JsonLd } from "../json-ld";

export function homeMetadata(lang: Lang) {
  const t = HOME[lang];
  return pageMetadata({ lang, path: "/", title: t.metaTitle, description: t.metaDescription, absoluteTitle: true });
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const articles = listArticles(lang).slice(0, 3);
  return (
    <main>
      <JsonLd data={[organizationLd(lang), websiteLd(lang)]} />

      {/* ─── Первый экран: градиентная панель, по центру заголовок, внизу карточка с банками ─── */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="site-hero-gradient overflow-hidden rounded-[32px]">
          <Container className="pt-14 text-center lg:pt-20">
            <p className="site-eyebrow text-[var(--color-paper)]/80">{t.kicker}</p>
            <h1 className="b2b-display mx-auto mt-5 max-w-[920px] text-balance text-[var(--color-paper)] lg:text-[64px] lg:leading-[1.08]">
              {t.title}
            </h1>
            <p className="mx-auto mt-6 max-w-[680px] text-[18px] leading-[1.5] text-[var(--color-paper)]/90 lg:text-[20px]">{t.lead}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "light", size: "lg" })}>
                {t.ctaPrimary}
              </Link>
              <Link href={href(lang, "/about")} className={buttonClass({ variant: "ghost", size: "lg" })}>
                {t.ctaSecondary}
              </Link>
            </div>
          </Container>

          <Container className="mt-12 pb-6 lg:mt-16 lg:pb-10">
            <div className="grid items-center gap-8 rounded-[28px] bg-[var(--color-paper)] p-6 b2b-shadow-product sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-12">
              <div className="text-left">
                <Eyebrow>{lang === "en" ? "Portfolio" : "Портфель"}</Eyebrow>
                <h2 className="mt-3 text-[30px] font-bold leading-[1.2] text-balance lg:text-[38px]">{t.brandsTitle}</h2>
                <p className="mt-4 text-[17px] leading-[1.5] text-[var(--color-slate-gray)]">{t.brandsLead}</p>
                <ul className="mt-6 space-y-3">
                  {t.stats.map((s) => (
                    <li key={s.label} className="flex items-center gap-3 text-[16px]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[var(--color-signal-blue)]">
                        <Check aria-hidden className="size-3.5" strokeWidth={3} />
                      </span>
                      <span>
                        <b className="font-bold">{s.value}</b> <span className="text-[var(--color-slate-gray)]">{s.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="site-soft-gradient rounded-[22px] px-4 pt-8 sm:px-10">
                <ProductCluster
                  eager
                  ids={["solgar-coq10", "vitamin-d3", "solgar-vitamin-d3", "now-magnesium-citrate", "triple-zinc", "solgar-vitamin-c", "now-vitamin-d3"]}
                />
              </div>
            </div>
          </Container>
        </div>
      </section>

      <Section className="py-10 lg:py-12">
        <LogoStrip caption={t.brandsCaption} />
      </Section>

      {/* ─── Как работаем: заголовок по центру и четыре карточки в ряд ─── */}
      <Section>
        <div className="text-center">
          <Eyebrow>{lang === "en" ? "How it works" : "Как мы работаем"}</Eyebrow>
          <h2 className="b2b-h2 mx-auto mt-4 max-w-[760px] text-balance">{t.processTitle}</h2>
          <p className="b2b-lead mx-auto mt-4 max-w-[620px]">{t.processLead}</p>
          <PrimaryCta lang={lang} label={t.ctaPrimary} className="mt-8" />
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.map((s, i) => (
            <li key={s.title} className="site-card-gradient flex min-h-[260px] flex-col rounded-[24px] border border-[var(--color-hairline)] p-6">
              <span className="text-[14px] font-bold text-[var(--color-signal-blue)]">0{i + 1}</span>
              <h3 className="mt-3 text-[22px] font-bold leading-[1.25]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-[var(--color-slate-gray)]">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ─── Услуги: список слева, визуал справа ─── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{lang === "en" ? "Services" : "Услуги"}</Eyebrow>
            <h2 className="b2b-h2 mt-4 text-balance">{t.servicesTitle}</h2>
            <ul className="mt-8 divide-y divide-[var(--color-hairline)] border-t border-[var(--color-hairline)]">
              {services(lang).map((s) => (
                <li key={s.slug}>
                  <Link href={href(lang, `/services/${s.slug}`)} className="group flex items-start gap-4 py-6">
                    <IconTile name={s.icon} className="size-10 rounded-[10px] [&>svg]:size-5" />
                    <span className="flex-1">
                      <span className="block text-[18px] font-semibold leading-[1.4]">{s.name}</span>
                      <span className="mt-1 block text-[15px] leading-[1.5] text-[var(--color-slate-gray)]">{s.short}</span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-[var(--color-pebble)] text-[var(--color-ink-navy)] transition-colors group-hover:bg-[var(--color-ink-navy)] group-hover:text-[var(--color-paper)]">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-hero-gradient rounded-[32px] p-6 sm:p-10">
            <ul className="grid grid-cols-2 gap-3">
              {t.stats.map((s) => (
                <li key={s.label} className="rounded-[20px] bg-[var(--color-paper)] p-5 b2b-shadow-card">
                  <div className="text-[26px] font-bold leading-[1.15] lg:text-[34px]">{s.value}</div>
                  <div className="mt-2 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">{s.label}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <RowHeader eyebrow={lang === "en" ? "Clients" : "Клиенты"} title={t.clientsTitle} lead={t.clientsLead} />
        <div className="mt-10">
          <PointsGrid
            lang={lang}
            points={clients(lang).map((c) => ({ icon: c.icon, title: c.name, body: c.short, href: href(lang, `/clients/${c.slug}`) }))}
          />
        </div>
      </Section>

      <Section>
        <RowHeader eyebrow={lang === "en" ? "Brands" : "Бренды"} title={t.brandsTitle} link={{ to: href(lang, "/brands"), label: t.allBrands }} />
        <div className="mt-10">
          <BrandsGrid lang={lang} brands={siteBrands(lang)} />
        </div>
      </Section>

      <Section>
        <RowHeader eyebrow={lang === "en" ? "Markets" : "Рынки"} title={t.marketsTitle} lead={t.marketsLead} link={{ to: href(lang, "/markets"), label: t.allMarkets }} />
        <div className="mt-10">
          <MarketsMapBlock lang={lang} markets={markets(lang)} />
        </div>
      </Section>

      {articles.length > 0 && (
        <Section>
          <RowHeader eyebrow={lang === "en" ? "Insights" : "Статьи"} title={t.insightsTitle} lead={t.insightsLead} link={{ to: href(lang, "/insights"), label: ui(lang).allArticles }} />
          <div className="mt-10">
            <ArticlesGrid lang={lang} articles={articles} />
          </div>
        </Section>
      )}

      <FaqSection lang={lang} items={t.faq} title={t.faqTitle} />
      <CtaBand lang={lang} />
    </main>
  );
}
