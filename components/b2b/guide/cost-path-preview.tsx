import { Badge, Card } from "@/components/b2b/ui/card";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import type { B2BLang } from "@/lib/b2b/i18n";
import { cn } from "@/lib/utils";

const COLS = "grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] gap-x-3";

const TEXT = {
  ru: {
    kicker: "Пример: витамин D3, 240 капсул",
    title: "Путь одной банки",
    path: "Завод → трейдер → трейдер → полка",
    cols: ["Этап", "Наценка", "Цена за банку"],
    teaser: "Полный разбор — в гайде",
    rows: [
      { stage: "Завод в США", step: "Закупка", price: "$4.20" },
      { stage: "Трейдер в ЕС", step: "+25%", price: "$5.25" },
      { stage: "Трейдер в регионе", step: "+30%", price: "$6.80" },
      { stage: "Полка аптеки", step: "+45%", price: "$9.90" },
    ],
  },
  en: {
    kicker: "Example: vitamin D3, 240 capsules",
    title: "The path of one bottle",
    path: "Factory → trader → trader → shelf",
    cols: ["Stage", "Markup", "Price per bottle"],
    teaser: "Full breakdown in the guide",
    rows: [
      { stage: "US factory", step: "Purchase", price: "$4.20" },
      { stage: "EU trader", step: "+25%", price: "$5.25" },
      { stage: "Regional trader", step: "+30%", price: "$6.80" },
      { stage: "Pharmacy shelf", step: "+45%", price: "$9.90" },
    ],
  },
} satisfies Record<B2BLang, unknown>;

/** Превью страницы гайда: путь одной банки, нижняя половина под blur. */
export function CostPathPreview({ lang }: { lang: B2BLang }) {
  const t = TEXT[lang];
  return (
    <BlobbedVisual className="mx-auto w-full max-w-[520px]">
      <Card variant="product">
        <div className="border-b border-[var(--color-hairline)] px-5 py-4">
          <div className="text-[12px] font-medium leading-[1.5] text-[var(--color-slate-gray)]">
            {t.kicker}
          </div>
          <div className="text-[16px] font-semibold leading-[1.4]">{t.title}</div>
          <div className="mt-1 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
            {t.path}
          </div>
        </div>
        <div
          className={cn(
            COLS,
            "bg-[var(--color-pebble)] px-5 py-2.5 text-[12px] font-medium leading-[1.5] text-[var(--color-slate-gray)]",
          )}
        >
          <span>{t.cols[0]}</span>
          <span>{t.cols[1]}</span>
          <span className="text-right">{t.cols[2]}</span>
        </div>
        <ul className="divide-y divide-[var(--color-hairline)]">
          {t.rows.slice(0, 2).map((r) => (
            <Row key={r.stage} {...r} />
          ))}
        </ul>
        <div className="relative">
          <ul aria-hidden className="select-none divide-y divide-[var(--color-hairline)] border-t border-[var(--color-hairline)] blur-[4px]">
            {t.rows.slice(2).map((r) => (
              <Row key={r.stage} {...r} />
            ))}
          </ul>
          <div className="absolute inset-0 grid place-items-center">
            <Badge size="md" className="b2b-shadow-card">{t.teaser}</Badge>
          </div>
        </div>
      </Card>
    </BlobbedVisual>
  );
}

function Row({ stage, step, price }: { stage: string; step: string; price: string }) {
  return (
    <li className={cn(COLS, "items-center px-5 py-3.5 text-[14px] leading-[1.4]")}>
      <span className="font-semibold">{stage}</span>
      <span className="text-[var(--color-slate-gray)]">{step}</span>
      <span className="text-right font-semibold">{price}</span>
    </li>
  );
}
