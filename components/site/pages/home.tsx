import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
import { ArticlesGrid, CtaBand, Eyebrow, FaqSection, PointsGrid, RowHeader } from "../blocks";
import { BrandsGrid, MarketsGrid } from "../cards";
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

      {/* ─── Первый экран: короткий заголовок, две кнопки и фото в градиентной панели ─── */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="site-hero-gradient overflow-hidden rounded-[32px]">
          <Container className="pt-14 text-center lg:pt-20">
            <p className="site-eyebrow text-[var(--color-paper)]/80">{t.kicker}</p>
            <h1 className="b2b-display mx-auto mt-5 max-w-[860px] text-balance text-[var(--color-paper)] lg:text-[64px] lg:leading-[1.08]">
              {t.heroTitle}
            </h1>
            <p className="mx-auto mt-5 max-w-[560px] text-[18px] leading-[1.5] text-[var(--color-paper)]/90 lg:text-[20px]">{t.heroLead}</p>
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
            {/* Банки брендов из портфеля на белой подложке */}
            <div className="rounded-[28px] bg-[var(--color-paper)]/85 px-4 pt-10 b2b-shadow-product backdrop-blur sm:px-10">
              <ProductCluster
                eager
                className="mx-auto max-w-[760px]"
                ids={["solgar-coq10", "vitamin-d3", "solgar-vitamin-d3", "now-magnesium-citrate", "triple-zinc", "solgar-vitamin-c", "now-vitamin-d3"]}
              />
            </div>
          </Container>
        </div>
      </section>

      <Section className="py-10 lg:py-12">
        <LogoStrip caption={t.brandsCaption} />
      </Section>

      {/* ─── Как работаем: тёмная панель, слева заголовок, справа шаги со сроками ─── */}
      <section className="px-3 py-12 sm:px-4 lg:py-16">
        <div className="rounded-[32px] bg-[var(--color-ink-navy)] text-[var(--color-paper)]">
          <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="site-eyebrow text-[var(--color-mist-gray)]">{lang === "en" ? "How it works" : "Как мы работаем"}</p>
              <h2 className="b2b-h2 mt-4 text-balance text-[var(--color-paper)]">{t.processTitle}</h2>
              <p className="mt-4 max-w-[460px] text-[18px] leading-[1.5] text-[var(--color-mist-gray)]">{t.processLead}</p>
              <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "light", size: "lg", className: "mt-8 w-full sm:w-auto" })}>
                {t.ctaPrimary}
              </Link>
            </div>
            <ol className="relative">
              {t.process.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0">
                  {/* Линия между шагами */}
                  {i < t.process.length - 1 && (
                    <span aria-hidden className="absolute left-[23px] top-12 bottom-0 w-px bg-white/15" />
                  )}
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-signal-blue)] text-[18px] font-bold">
                    {i + 1}
                  </span>
                  <div className="flex-1 rounded-[20px] border border-white/10 bg-white/[0.04] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-[22px] font-bold leading-[1.25]">{s.title}</h3>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold text-[var(--color-paper)]">{s.when}</span>
                    </div>
                    <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-mist-gray)]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </section>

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
          <MarketsGrid lang={lang} markets={markets(lang)} />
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
