import { Check, Mail, Pill, ShoppingCart, Truck, X } from "lucide-react";
import { ButtonLink } from "@/components/b2b/ui/button";
import { Badge, Card } from "@/components/b2b/ui/card";
import { Accordion } from "@/components/b2b/ui/accordion";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import {
  Container,
  Footer,
  Header,
  PhoneLink,
  Section,
  SectionHeader,
  TopStrip,
} from "@/components/b2b/ui/chrome";
import { StickyBar } from "@/components/b2b/ui/sticky-bar";
import { BottleGroup, ProductCluster } from "@/components/b2b/ui/bottles";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { EMAIL, FACTS } from "@/lib/b2b/constants";
import type { B2BLang } from "@/lib/b2b/i18n";
import { PriceListMockup } from "./price-list-mockup";
import { OfficesCard } from "./offices-card";
import { Comparison } from "./comparison";
import { LeadForm } from "./lead-form";

function landingText(lang: B2BLang) {
  const f = FACTS[lang];
  if (lang === "en") {
    return {
      cta: "Get the B2B price list",
      topStrip: "B2B only · Minimum order from $5,000 · No retail orders",
      badge: "For distributors and pharmacy chains",
      h1: "Wholesale vitamins and sports nutrition from the US and EU",
      lead: "Direct contracts with manufacturers. Up to −35% vs. buying through traders. Ready-made documents for your market.",
      heroChecks: [`Price list in ${f.priceIn}`, `Shipping in ${f.shipping}`],
      brandsCaption: `${f.brands} brands under direct contracts`,
      brandsTitle: "US and EU brands in one price list",
      brandsLead: `NOW Foods, Solgar, Optimum Nutrition and more — ${f.brands} vitamin and sports nutrition brands under direct contracts with manufacturers.`,
      brandPoints: [
        "Direct contracts with US and EU manufacturers",
        `Price list for your SKU list in ${f.priceIn}`,
        "Minimum order — $5,000 per brand",
      ],
      stats: [
        { value: f.discount, label: "vs. buying through traders" },
        { value: f.shipping, label: "shipping" },
        { value: f.countries, label: "we deliver to" },
        { value: f.minOrder, label: "minimum order per brand" },
      ],
      audienceTitle: "Who we work with",
      audience: [
        { title: "Distributors", body: "Regular supplies for your region and sales channels" },
        { title: "Pharmacy chains", body: "A range with all the documents pharmacy shelves require" },
        {
          title: "Online stores and marketplace sellers",
          body: "Documents and barcodes for product listings",
        },
      ],
      noRetail: "We don't work with individuals or retail orders",
      comparisonTitle: "Through a trader or direct from the manufacturer",
      stepsTitle: "How we work",
      steps: [
        { title: "Request", body: "Business type, volume and destination country" },
        { title: "Price list for your SKUs in 1 day", body: "Prices for your items and a logistics estimate" },
        { title: "Order", body: "We lock in prices, volume and timing" },
        { title: `Shipping in ${f.shipping}`, body: "From the date of payment" },
      ],
      shipFromTitle: "Where we ship from",
      shipFromLead: "Offices in Chicago, Warsaw and Dubai. Warehouses in the US and EU.",
      formTitle: "Get the B2B price list in 1 business day",
      formSubtitle: "We'll send prices for your SKUs and work out logistics and documents for your market",
      faqTitle: "FAQ",
      faq: [
        { q: "What is the minimum order?", a: "From $5,000 per brand." },
        { q: "Which currencies do you accept?", a: "USD, and KZT or UZS by agreement." },
        { q: "What are the lead times?", a: "14–28 days from the date of payment." },
      ],
      sticky: "Get the price list",
    };
  }
  return {
    cta: "Получить B2B-прайс",
    topStrip: "Только B2B · Минимальный заказ от $5 000 · Розница не обслуживается",
    badge: "Для дистрибьюторов и аптечных сетей",
    h1: "Оптовые поставки витаминов и спортпита из США и ЕС",
    lead: "Прямые контракты с фабриками. До −35% к закупке через трейдеров. Готовые документы под ваш рынок.",
    heroChecks: [`Прайс за ${f.priceIn}`, `Отгрузка ${f.shipping}`],
    brandsCaption: `${f.brands} брендов с прямыми контрактами`,
    brandsTitle: "Бренды США и ЕС в одном прайсе",
    brandsLead: `NOW Foods, Solgar, Optimum Nutrition и другие — всего ${f.brands} брендов витаминов и спортпита по прямым контрактам с фабриками.`,
    brandPoints: [
      "Прямые контракты с фабриками США и ЕС",
      `Прайс по вашему списку SKU за ${f.priceIn}`,
      "Минимальный заказ — $5 000 на бренд",
    ],
    stats: [
      { value: f.discount, label: "к закупке через трейдеров" },
      { value: f.shipping, label: "отгрузка" },
      { value: f.countries, label: "поставок" },
      { value: `от ${f.minOrder}`, label: "минимальный заказ на бренд" },
    ],
    audienceTitle: "Для кого работаем",
    audience: [
      { title: "Дистрибьюторы", body: "Регулярные поставки под ваш регион и каналы сбыта" },
      { title: "Аптечные сети", body: "Ассортимент с документами под полку аптеки" },
      {
        title: "Интернет-магазины и селлеры маркетплейсов",
        body: "Документы и штрихкоды для карточек товара",
      },
    ],
    noRetail: "Не работаем с физлицами и розничными заказами",
    comparisonTitle: "Трейдер или напрямую с завода",
    stepsTitle: "Как работаем",
    steps: [
      { title: "Заявка", body: "Тип бизнеса, объём и страна поставки" },
      { title: "Прайс под ваш SKU-лист за 1 день", body: "Цены по вашим позициям и расчёт логистики" },
      { title: "Заказ", body: "Фиксируем цены, объём и сроки" },
      { title: `Отгрузка ${f.shipping}`, body: "С момента оплаты" },
    ],
    shipFromTitle: "Откуда отгружаем",
    shipFromLead: "Офисы в Чикаго, Варшаве и Дубае. Склады в США и ЕС.",
    formTitle: "Получите B2B-прайс за 1 рабочий день",
    formSubtitle: "Пришлём цены по вашим SKU, рассчитаем логистику и документы под ваш рынок",
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Какой минимальный заказ?", a: "От $5 000 на один бренд." },
      { q: "В какой валюте оплата?", a: "USD, а также KZT и UZS по договорённости." },
      { q: "Какие сроки?", a: "14–28 дней с момента оплаты." },
    ],
    sticky: "Получить прайс",
  };
}

const AUDIENCE_ICONS = [Truck, Pill, ShoppingCart];

export function B2BLanding({ lang }: { lang: B2BLang }) {
  const t = landingText(lang);
  return (
    <>
      <TopStrip>{t.topStrip}</TopStrip>
      <Header right={<PhoneLink />} />

      <main>
        {/* ─── Hero ─── */}
        <section id="hero" className="pb-12 pt-10 lg:pb-16 lg:pt-16">
          <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Badge size="md">{t.badge}</Badge>
              <h1 className="b2b-display mt-5 text-balance">{t.h1}</h1>
              <p className="b2b-lead mt-5 max-w-[560px]">{t.lead}</p>
              <ButtonLink href="#form" size="lg" className="mt-8 w-full sm:w-auto">
                {t.cta}
              </ButtonLink>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium leading-[1.4] text-[var(--color-slate-gray)]">
                {t.heroChecks.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Check aria-hidden className="size-4 text-[var(--color-signal-blue)]" strokeWidth={2.5} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            {/* Коллаж: прайс-лист и банки поверх его нижнего правого угла. */}
            <div className="relative pb-32 sm:pb-16 lg:pb-20">
              <PriceListMockup lang={lang} />
              <BottleGroup
                eager
                ids={["solgar-vitamin-c", "now-vitamin-d3", "triple-zinc"]}
                className="absolute bottom-0 right-1 w-[64%] sm:-bottom-2 sm:right-0 sm:w-[54%] lg:-right-10 lg:w-[60%]"
              />
            </div>
          </Container>
        </section>

        {/* ─── Бренды ─── */}
        <Section className="py-8 lg:py-10">
          <LogoStrip caption={t.brandsCaption} />
        </Section>

        {/* ─── Бренды в одном прайсе: текст + композиция банок ─── */}
        <Section>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="b2b-h2 text-balance">{t.brandsTitle}</h2>
              <p className="b2b-lead mt-4 max-w-[520px]">{t.brandsLead}</p>
              <ul className="mt-6 space-y-3">
                {t.brandPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[18px] font-medium leading-[1.4]">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[var(--color-signal-blue)]">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <BlobbedVisual className="mx-auto w-full max-w-[520px]">
              <ProductCluster
                ids={[
                  "solgar-coq10",
                  "vitamin-d3",
                  "solgar-vitamin-d3",
                  "now-magnesium-citrate",
                  "triple-zinc",
                  "solgar-vitamin-c",
                  "now-vitamin-d3",
                ]}
              />
            </BlobbedVisual>
          </div>
        </Section>

        {/* ─── Цифры ─── */}
        <Section className="pt-4 lg:pt-6">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {t.stats.map((s) => (
              <li key={s.label}>
                <Card className="h-full p-5 lg:p-6">
                  <div className="text-[24px] font-bold leading-[1.21] lg:text-[38px]">{s.value}</div>
                  <div className="mt-2 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
                    {s.label}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        {/* ─── Для кого ─── */}
        <Section>
          <SectionHeader title={t.audienceTitle} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {t.audience.map((a, i) => {
              const Icon = AUDIENCE_ICONS[i];
              return (
                <li key={a.title}>
                  <Card className="h-full">
                    <span className="grid size-12 place-items-center rounded-[12px] bg-[var(--color-pebble)] text-[var(--color-signal-blue)]">
                      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                    </span>
                    <div className="mt-5 text-[20px] font-semibold leading-[1.4]">{a.title}</div>
                    <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">{a.body}</p>
                  </Card>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
            <X aria-hidden className="size-4 shrink-0" strokeWidth={2.5} />
            {t.noRetail}
          </p>
        </Section>

        {/* ─── Трейдер или напрямую ─── */}
        <Section>
          <SectionHeader title={t.comparisonTitle} />
          <div className="mx-auto mt-10 max-w-[960px]">
            <Comparison lang={lang} />
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="#form" size="lg" className="w-full sm:w-auto">
              {t.cta}
            </ButtonLink>
          </div>
        </Section>

        {/* ─── Как работаем ─── */}
        <Section>
          <SectionHeader title={t.stepsTitle} />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {t.steps.map((s, i) => (
              <li key={s.title}>
                <span className="grid size-10 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[16px] font-bold text-[var(--color-deep-cobalt)]">
                  {i + 1}
                </span>
                <div className="mt-4 text-[20px] font-semibold leading-[1.4]">{s.title}</div>
                <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ─── Откуда отгружаем ─── */}
        <Section>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="b2b-h2 text-balance">{t.shipFromTitle}</h2>
              <p className="b2b-lead mt-4 max-w-[520px]">{t.shipFromLead}</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <PhoneLink />
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--color-ink-navy)] hover:text-[var(--color-signal-blue)]"
                >
                  <Mail aria-hidden className="size-4" strokeWidth={2} />
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="relative">
              <OfficesCard lang={lang} />
              {/* Флакон NOW и банка — в правой (пустой) части строк, над подвалом карточки. */}
              <BottleGroup
                ids={["now-magnesium-citrate", "marine-collagen"]}
                className="absolute bottom-[64px] right-1 w-[44%] sm:w-[40%] lg:-right-10 lg:w-[44%]"
              />
            </div>
          </div>
        </Section>

        {/* ─── Форма ─── */}
        <Section id="form" className="scroll-mt-16">
          <SectionHeader title={t.formTitle} subtitle={t.formSubtitle} />
          <div className="mx-auto mt-10 max-w-[760px]">
            <LeadForm lang={lang} />
          </div>
        </Section>

        {/* ─── FAQ ─── */}
        <Section>
          <SectionHeader title={t.faqTitle} />
          <div className="mx-auto mt-10 max-w-[800px]">
            <Accordion items={t.faq} />
          </div>
        </Section>
      </main>

      <Footer lang={lang} className="pb-28 lg:pb-10" />
      <StickyBar label={t.sticky} />
    </>
  );
}
