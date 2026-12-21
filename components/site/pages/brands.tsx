import { ExternalLink } from "lucide-react";
import { Card } from "@/components/b2b/ui/card";
import { Section } from "@/components/b2b/ui/chrome";
import { siteBrands, type SiteBrand } from "@/lib/site/brands";
import { absUrl, href, type Lang } from "@/lib/site/config";
import { BRANDS_INDEX } from "@/lib/site/content/pages";
import { pageMetadata } from "@/lib/site/seo";
import { itemListLd } from "@/lib/site/schema";
import { CtaBand, PageHero, PointsGrid, PrimaryCta, RowHeader } from "../blocks";
import { BrandLogo } from "../brand-logo";
import { BrandsGrid } from "../cards";
import { JsonLd } from "../json-ld";

export function brandsMetadata(lang: Lang) {
  const t = BRANDS_INDEX[lang];
  return pageMetadata({ lang, path: "/brands", title: t.metaTitle, description: t.metaDescription });
}

export function BrandsIndexPage({ lang }: { lang: Lang }) {
  const t = BRANDS_INDEX[lang];
  const brands = siteBrands(lang);
  return (
    <main>
      <JsonLd data={itemListLd(lang, brands.map((b) => ({ name: b.name, path: `/brands/${b.slug}` })))} />
      <PageHero lang={lang} crumbs={[{ name: t.kicker, path: "/brands" }]} kicker={t.kicker} title={t.title} lead={t.lead} actions={<PrimaryCta lang={lang} />} />
      <Section className="pt-0 lg:pt-0">
        <BrandsGrid lang={lang} brands={brands} />
        <p className="mt-8 text-center text-[16px] font-medium text-[var(--color-slate-gray)]">{t.more}</p>
      </Section>
      <CtaBand lang={lang} />
    </main>
  );
}

function brandTitle(lang: Lang, b: SiteBrand) {
  return lang === "en" ? `${b.name} wholesale — supply from the manufacturer` : `${b.name} оптом — поставки от производителя`;
}

function brandDescription(lang: Lang, b: SiteBrand) {
  const cats = b.categories.slice(0, 3).join(", ").toLowerCase();
  return lang === "en"
    ? `Buy ${b.name} wholesale${cats ? ` (${cats})` : ""} direct from the manufacturer: price list in 1 business day, shipping in 14–28 days, from $5,000 per brand. Central Asia, Caucasus, UAE.`
    : `${b.name} оптом${cats ? `: ${cats}` : ""} — напрямую от производителя. Прайс за 1 рабочий день, отгрузка 14–28 дней, от $5 000 на бренд. Казахстан, Узбекистан, Кавказ, ОАЭ.`;
}

export function brandMetadata(lang: Lang, b: SiteBrand) {
  return pageMetadata({ lang, path: `/brands/${b.slug}`, title: brandTitle(lang, b), description: brandDescription(lang, b) });
}

export function BrandPage({ lang, b }: { lang: Lang; b: SiteBrand }) {
  const t = BRANDS_INDEX[lang];
  const facts = [
    b.country && { label: t.facts.country, value: b.country },
    b.hq && { label: t.facts.hq, value: b.hq },
    b.founded && { label: t.facts.founded, value: String(b.founded) },
    b.parent && { label: t.facts.parent, value: b.parent },
  ].filter((f): f is { label: string; value: string } => !!f);
  const others = siteBrands(lang).filter((o) => o.slug !== b.slug);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Brand",
          name: b.name,
          url: absUrl(href(lang, `/brands/${b.slug}`)),
          ...(b.logo?.logo ? { logo: absUrl(b.logo.logo) } : {}),
          ...(b.description ? { description: b.description } : {}),
          ...(b.website ? { sameAs: [b.website] } : {}),
        }}
      />
      <PageHero
        lang={lang}
        crumbs={[
          { name: t.kicker, path: "/brands" },
          { name: b.name, path: `/brands/${b.slug}` },
        ]}
        kicker={t.kicker}
        title={brandTitle(lang, b)}
        lead={brandDescription(lang, b)}
        actions={<PrimaryCta lang={lang} label={t.cta(b.name)} />}
        visual={
          <Card className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-6 p-10">
            <div className="flex h-24 items-center">
              <BrandLogo brand={b.logo} name={b.name} area={9000} maxH={96} />
            </div>
            {facts.length > 0 && (
              <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--color-hairline)] pt-6">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[13px] text-[var(--color-slate-gray)]">{f.label}</dt>
                    <dd className="text-[16px] font-semibold leading-[1.4]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {b.website && (
              <a
                href={b.website}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-signal-blue)] hover:underline"
              >
                {t.facts.website}
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            )}
          </Card>
        }
      />

      {(b.description || b.categories.length > 0) && (
        <Section className="pt-0 lg:pt-0">
          <Card className="grid gap-10 p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:p-12">
            {b.description && (
              <div>
                <h2 className="b2b-h2 text-balance">{t.about(b.name)}</h2>
                <p className="mt-5 text-[18px] leading-[1.7] text-[var(--color-slate-gray)]">{b.description}</p>
              </div>
            )}
            {b.categories.length > 0 && (
              <div>
                <h2 className="text-[20px] font-semibold">{t.categories}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {b.categories.map((c) => (
                    <li key={c} className="rounded-full bg-[var(--color-pebble)] px-4 py-2 text-[15px] font-medium">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </Section>
      )}

      <Section>
        <RowHeader title={t.wholesaleTitle(b.name)} />
        <div className="mt-10">
          <PointsGrid points={t.wholesale} />
        </div>
      </Section>

      <Section>
        <RowHeader title={t.otherBrands} link={{ to: href(lang, "/brands"), label: t.kicker }} />
        <div className="mt-10">
          <BrandsGrid lang={lang} brands={others.slice(0, 5)} />
        </div>
      </Section>

      <CtaBand lang={lang} />
    </main>
  );
}
