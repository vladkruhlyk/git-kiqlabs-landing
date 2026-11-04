import { ButtonLink } from "@/components/b2b/ui/button";
import { Badge, Card } from "@/components/b2b/ui/card";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import { Container, Footer, Header, Section, SectionHeader } from "@/components/b2b/ui/chrome";
import { FACTS } from "@/lib/b2b/constants";
import type { B2BCountry } from "@/lib/b2b/countries";
import { b2bPath, type B2BLang } from "@/lib/b2b/i18n";
import { guidePdf } from "@/lib/b2b/guides";
import { CostPathPreview } from "./cost-path-preview";
import { GuideCover } from "./guide-cover";
import { GuideForm } from "./guide-form";

/** Название гайда под страну (без ?country — общий вариант для региона). */
export function guideTitle(lang: B2BLang, country?: B2BCountry): string {
  return lang === "en"
    ? `How to import vitamins from the US to ${country?.en.ref ?? "Central Asia"}`
    : `Как завезти витамины из США в ${country?.acc ?? "Центральную Азию"}`;
}

function guideText(lang: B2BLang, country?: B2BCountry) {
  const f = FACTS[lang];
  const title = guideTitle(lang, country);
  if (lang === "en") {
    const union = country?.en.union;
    return {
      title,
      cta: "Get the guide",
      headerBadge: "Free for businesses",
      badge: "Guide 2026 · 14 pages",
      lead: `Documents, lead times and real landed cost — for pharmacy chains, distributors and ${country?.en.marketplace ?? "marketplace"} sellers`,
      pdfNote: "The PDF is available right after you submit the form",
      insideTitle: "What's inside",
      contents: [
        `Which documents you need to import${union ? ` into the ${union}` : ""} and how long they take`,
        "Cost breakdown of one SKU from factory to shelf",
        "Top 20 items with the best margins in the region",
        "5 mistakes that cost importers their first shipment",
        "Checklist before your first purchase",
      ],
      marginTitle: "Where import margins get lost",
      marginLead:
        "The path of one SKU, step by step — purchase, logistics, customs clearance, documents. At every stage you can see how much the middleman adds and what a direct contract removes.",
      forWhomTitle: "Who it's for",
      forWhom:
        "For companies that already import, or plan to buy, vitamins and supplements wholesale from $5,000.",
      notForPrivate: "The guide is not intended for private buyers.",
      authorTitle: "Who wrote it",
      author: `KIQ Labs Global: direct contracts with ${f.brands} manufacturers in the US and EU, deliveries to ${f.countries}, offices in Chicago, Warsaw and Dubai.`,
      brandsCaption: "Brands under direct contracts",
      formTitle: "Get the guide for free",
      guideName: `Guide “${title}”`,
    };
  }
  const union = country?.union;
  return {
    title,
    cta: "Получить гайд",
    headerBadge: "Бесплатно для бизнеса",
    badge: "Гайд 2026 · 14 страниц",
    lead: `Документы, сроки и реальная себестоимость — для аптечных сетей, дистрибьюторов и селлеров ${country?.marketplace ?? "маркетплейсов"}`,
    pdfNote: "PDF доступен сразу после отправки формы",
    insideTitle: "Что внутри",
    contents: [
      `Какие документы нужны для ввоза${union ? ` в ${union}` : ""} и сколько их ждать`,
      "Разбор себестоимости одного SKU от завода до полки",
      "Топ-20 позиций с лучшей маржой в регионе",
      "5 ошибок, на которых теряют первую партию",
      "Чек-лист перед первой закупкой",
    ],
    marginTitle: "Где теряется маржа на импорте",
    marginLead:
      "Путь одного SKU разобран по шагам — закупка, логистика, растаможка, документы. На каждом этапе видно, сколько добавляет посредник и что из этого можно убрать при прямом контракте.",
    forWhomTitle: "Для кого",
    forWhom:
      "Для компаний, которые уже импортируют или планируют закупать витамины и БАДы оптом от $5 000.",
    notForPrivate: "Гайд не предназначен для частных покупателей.",
    authorTitle: "Кто составил",
    author: `KIQ Labs Global: прямые контракты с ${f.brands} фабриками США и ЕС, поставки в ${f.countries}, офисы в Чикаго, Варшаве и Дубае.`,
    brandsCaption: "Бренды с прямыми контрактами",
    formTitle: "Получите гайд бесплатно",
    guideName: `Гайд «${title}»`,
  };
}

/** Лендинг лид-магнита. Подача — как у отраслевого издания: воздух, спокойный тон. */
export function GuideLanding({ lang, country }: { lang: B2BLang; country?: B2BCountry }) {
  const t = guideText(lang, country);
  return (
    <>
      <Header right={<Badge size="md">{t.headerBadge}</Badge>} />

      <main>
        {/* ─── Hero ─── */}
        <section className="pb-14 pt-10 lg:pb-24 lg:pt-20">
          <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <Badge size="md">{t.badge}</Badge>
              <h1 className="b2b-display mt-5 text-balance">{t.title}</h1>
              <p className="b2b-lead mt-5 max-w-[560px]">{t.lead}</p>
              <ButtonLink href="#form" size="lg" className="mt-8 w-full sm:w-auto">
                {t.cta}
              </ButtonLink>
              <p className="mt-3 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
                {t.pdfNote}
              </p>
            </div>
            <GuideCover lang={lang} title={t.title} />
          </Container>
        </section>

        {/* ─── Что внутри ─── */}
        <Section className="lg:py-20">
          <SectionHeader title={t.insideTitle} />
          <ol className="mx-auto mt-10 grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.contents.map((item, i) => (
              <li key={item}>
                <Card className="h-full">
                  <span className="text-[38px] font-bold leading-[1.21] text-[var(--color-mist-gray)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-[20px] font-semibold leading-[1.4]">{item}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        {/* ─── Превью страницы ─── */}
        <Section className="lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:order-2">
              <h2 className="b2b-h2 text-balance">{t.marginTitle}</h2>
              <p className="b2b-lead mt-5 max-w-[520px]">{t.marginLead}</p>
            </div>
            <div className="lg:order-1">
              <CostPathPreview lang={lang} />
            </div>
          </div>
        </Section>

        {/* ─── Для кого ─── */}
        <Section className="lg:py-20">
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className="b2b-h2">{t.forWhomTitle}</h2>
            <p className="mt-5 text-[20px] leading-[1.4]">{t.forWhom}</p>
            <p className="mt-4 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
              {t.notForPrivate}
            </p>
          </div>
        </Section>

        {/* ─── Кто составил ─── */}
        <Section className="lg:py-20">
          <Card className="mx-auto max-w-[1000px] p-6 sm:p-10">
            <div className="text-center">
              <h2 className="b2b-h2">{t.authorTitle}</h2>
              <p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.5] text-[var(--color-slate-gray)]">
                {t.author}
              </p>
            </div>
            <div className="mt-10 border-t border-[var(--color-hairline)] pt-8">
              <LogoStrip caption={t.brandsCaption} />
            </div>
          </Card>
          <div className="mt-12 text-center">
            <ButtonLink href="#form" size="lg" className="w-full sm:w-auto">
              {t.cta}
            </ButtonLink>
          </div>
        </Section>

        {/* ─── Форма ─── */}
        <Section id="form" className="scroll-mt-16 lg:py-20">
          <SectionHeader title={t.formTitle} subtitle={t.title} />
          <div className="mx-auto mt-10 max-w-[760px]">
            <GuideForm
              lang={lang}
              countryCode={country?.code}
              countryName={country?.name ?? ""}
              pdfUrl={guidePdf(country?.code)}
              guideTitle={t.guideName}
              // В заявку — русское название, как и остальные ответы.
              inquiry={guideText("ru", country).guideName}
              quizHref={b2bPath(lang, `/quiz${country ? `?country=${country.code}` : ""}`)}
            />
          </div>
        </Section>
      </main>

      <Footer lang={lang} />
    </>
  );
}
