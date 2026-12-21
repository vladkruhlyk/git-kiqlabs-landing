import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { ProductCluster } from "@/components/b2b/ui/bottles";
import { Section } from "@/components/b2b/ui/chrome";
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
import { ArticlesGrid, CtaBand, FaqSection, PageHero, PointsGrid, PrimaryCta, RowHeader, SecondaryLink, StatsGrid, Steps } from "../blocks";
import { BrandsGrid, MarketsGrid } from "../cards";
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

      <PageHero
        lang={lang}
        kicker={t.kicker}
        title={t.title}
        lead={t.lead}
        actions={
          <>
            <PrimaryCta lang={lang} label={t.ctaPrimary} />
            <SecondaryLink to={href(lang, "/about")}>{t.ctaSecondary}</SecondaryLink>
          </>
        }
        visual={
          <BlobbedVisual className="mx-auto w-full max-w-[540px]">
            <ProductCluster
              eager
              ids={["solgar-coq10", "vitamin-d3", "solgar-vitamin-d3", "now-magnesium-citrate", "triple-zinc", "solgar-vitamin-c", "now-vitamin-d3"]}
            />
          </BlobbedVisual>
        }
      />

      <Section className="py-8 lg:py-10">
        <LogoStrip caption={t.brandsCaption} />
      </Section>

      <Section className="pt-4 lg:pt-6">
        <StatsGrid stats={t.stats} />
      </Section>

      <Section>
        <RowHeader title={t.servicesTitle} lead={t.servicesLead} link={{ to: href(lang, "/services"), label: ui(lang).readMore }} />
        <div className="mt-10">
          <PointsGrid
            lang={lang}
            points={services(lang).map((s) => ({ icon: s.icon, title: s.name, body: s.short, href: href(lang, `/services/${s.slug}`) }))}
          />
        </div>
      </Section>

      <Section>
        <RowHeader title={t.clientsTitle} lead={t.clientsLead} />
        <div className="mt-10">
          <PointsGrid
            lang={lang}
            points={clients(lang).map((c) => ({ icon: c.icon, title: c.name, body: c.short, href: href(lang, `/clients/${c.slug}`) }))}
          />
        </div>
      </Section>

      <Section>
        <RowHeader title={t.brandsTitle} lead={t.brandsLead} link={{ to: href(lang, "/brands"), label: t.allBrands }} />
        <div className="mt-10">
          <BrandsGrid lang={lang} brands={siteBrands(lang)} />
        </div>
      </Section>

      <Section>
        <RowHeader title={t.marketsTitle} lead={t.marketsLead} link={{ to: href(lang, "/markets"), label: t.allMarkets }} />
        <div className="mt-10">
          <MarketsGrid lang={lang} markets={markets(lang)} />
        </div>
      </Section>

      <Section>
        <RowHeader title={t.processTitle} />
        <div className="mt-10">
          <Steps steps={t.process} />
        </div>
      </Section>

      {articles.length > 0 && (
        <Section>
          <RowHeader title={t.insightsTitle} lead={t.insightsLead} link={{ to: href(lang, "/insights"), label: ui(lang).allArticles }} />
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
