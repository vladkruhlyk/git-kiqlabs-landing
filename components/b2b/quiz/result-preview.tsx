import { Calculator } from "lucide-react";
import { Badge, Card } from "@/components/b2b/ui/card";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { FACTS } from "@/lib/b2b/constants";
import type { B2BLang } from "@/lib/b2b/i18n";

const TEXT = {
  ru: {
    kicker: "Ваш расчёт",
    title: (place: string) => `Закупка · ${place}`,
    wholesale: "Опт · USD",
    categories: "Категории",
    categoriesValue: "Спортпит, витамины",
    country: "Страна",
    shipping: "Поставка",
    savings: "Экономия к рынку",
    hidden: "в расчёте",
    rows: [
      { label: "Закупочная цена", value: "$18 420" },
      { label: "Логистика до склада", value: "$1 260" },
      { label: "Ваша маржа на полке", value: "41%" },
    ],
  },
  en: {
    kicker: "Your estimate",
    title: (place: string) => `Purchase · ${place}`,
    wholesale: "Wholesale · USD",
    categories: "Categories",
    categoriesValue: "Sports nutrition, vitamins",
    country: "Country",
    shipping: "Shipping",
    savings: "Savings vs. market",
    hidden: "in your estimate",
    rows: [
      { label: "Purchase price", value: "$18,420" },
      { label: "Logistics to warehouse", value: "$1,260" },
      { label: "Your shelf margin", value: "41%" },
    ],
  },
} satisfies Record<B2BLang, unknown>;

/**
 * Превью итогового расчёта на стартовом экране квиза (цифры размыты).
 * Без страны — общий вариант; страна подставляется только из ?country=.
 */
export function ResultPreview({ lang, countryName }: { lang: B2BLang; countryName?: string }) {
  const t = TEXT[lang];
  const f = FACTS[lang];
  return (
    <BlobbedVisual className="mx-auto w-full max-w-[480px]">
      <Card variant="product">
        <div className="flex items-center gap-3 border-b border-[var(--color-hairline)] px-5 py-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-[8px] bg-[var(--color-pebble)] text-[var(--color-signal-blue)]">
            <Calculator aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <div className="text-[12px] font-medium leading-[1.5] text-[var(--color-slate-gray)]">
              {t.kicker}
            </div>
            <div className="truncate text-[16px] font-semibold leading-[1.4]">
              {t.title(countryName ?? t.wholesale)}
            </div>
          </div>
        </div>
        <dl className="divide-y divide-[var(--color-hairline)] text-[14px] leading-[1.4]">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5">
            <dt className="text-[var(--color-slate-gray)]">{t.categories}</dt>
            <dd className="text-right font-semibold">{t.categoriesValue}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 px-5 py-3.5">
            <dt className="text-[var(--color-slate-gray)]">{countryName ? t.country : t.shipping}</dt>
            <dd className="font-semibold">{countryName ?? f.shipping}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 bg-[var(--color-badge-fill)]/40 px-5 py-3.5">
            <dt className="text-[var(--color-slate-gray)]">{t.savings}</dt>
            <dd>
              <Badge>{f.discount}</Badge>
            </dd>
          </div>
          {t.rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-3 px-5 py-3.5">
              <dt className="text-[var(--color-slate-gray)]">{r.label}</dt>
              <dd className="font-semibold">
                <span aria-hidden className="select-none blur-[5px]">
                  {r.value}
                </span>
                <span className="sr-only">{t.hidden}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </BlobbedVisual>
  );
}
