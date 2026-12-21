import { Card } from "@/components/b2b/ui/card";
import { Section } from "@/components/b2b/ui/chrome";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import { OfficesCard } from "@/components/b2b/landing/offices-card";
import type { Lang } from "@/lib/site/config";
import type { IconName } from "@/lib/site/content/types";
import { ABOUT, HOME } from "@/lib/site/content/home";
import { pageMetadata } from "@/lib/site/seo";
import { organizationLd } from "@/lib/site/schema";
import { CtaBand, PageHero, PointsGrid, PrimaryCta, RowHeader, StatsGrid } from "../blocks";
import { JsonLd } from "../json-ld";

export function aboutMetadata(lang: Lang) {
  const t = ABOUT[lang];
  return pageMetadata({ lang, path: "/about", title: t.metaTitle, description: t.metaDescription, absoluteTitle: true });
}

export function AboutPage({ lang }: { lang: Lang }) {
  const t = ABOUT[lang];
  return (
    <main>
      <JsonLd data={organizationLd(lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ name: t.kicker, path: "/about" }]}
        kicker={t.kicker}
        title={t.title}
        lead={t.lead}
        actions={<PrimaryCta lang={lang} />}
      />

      <Section className="pt-0 lg:pt-0">
        <StatsGrid stats={HOME[lang].stats} />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <h2 className="b2b-h2 text-balance">{t.whoTitle}</h2>
          <div className="space-y-4 text-[18px] leading-[1.6] text-[var(--color-slate-gray)]">
            {t.who.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-8 lg:py-10">
        <LogoStrip caption={HOME[lang].brandsCaption} />
      </Section>

      <Section>
        <RowHeader title={t.principlesTitle} />
        <div className="mt-10">
          <PointsGrid cols={4} points={t.principles.map((p) => ({ ...p, icon: p.icon as IconName }))} />
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="b2b-h2 text-balance">{t.geoTitle}</h2>
            <p className="b2b-lead mt-4">{t.geo}</p>
          </div>
          <OfficesCard lang={lang} />
        </div>
      </Section>

      <Section>
        <Card className="p-8 lg:p-12">
          <h2 className="b2b-h2 text-balance">{t.qualityTitle}</h2>
          <p className="b2b-lead mt-4 max-w-[820px]">{t.quality}</p>
        </Card>
      </Section>

      <CtaBand lang={lang} />
    </main>
  );
}
