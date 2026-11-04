import { Check, X } from "lucide-react";
import { Card } from "@/components/b2b/ui/card";
import type { B2BLang } from "@/lib/b2b/i18n";

const TEXT = {
  ru: {
    param: "Параметр",
    trader: "Через трейдера",
    kiq: "С KIQ Labs",
    rows: [
      { param: "Закупочная цена", trader: "Розница + наценка", kiq: "Прямой контракт, до −35%" },
      { param: "Минимальная партия", trader: "От контейнера", kiq: "От $5 000 на бренд" },
      { param: "Срок", trader: "60–90 дней", kiq: "14–28 дней" },
      { param: "Документы", trader: "Делаете сами", kiq: "Готовое досье под рынок" },
    ],
  },
  en: {
    param: "Parameter",
    trader: "Through a trader",
    kiq: "With KIQ Labs",
    rows: [
      { param: "Purchase price", trader: "Retail + markup", kiq: "Direct contract, up to −35%" },
      { param: "Minimum batch", trader: "A full container", kiq: "From $5,000 per brand" },
      { param: "Lead time", trader: "60–90 days", kiq: "14–28 days" },
      { param: "Documents", trader: "You handle them yourself", kiq: "Ready-made dossier for your market" },
    ],
  },
} satisfies Record<B2BLang, unknown>;

/** Таблица «трейдер vs KIQ»: на десктопе таблица, на мобиле — стек карточек. */
export function Comparison({ lang }: { lang: B2BLang }) {
  const t = TEXT[lang];
  return (
    <>
      {/* Десктоп / планшет */}
      <Card className="hidden overflow-hidden p-0 md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--color-hairline)] text-[14px] font-medium leading-[1.4] text-[var(--color-slate-gray)]">
              <th scope="col" className="w-[28%] px-6 py-4 font-medium">{t.param}</th>
              <th scope="col" className="w-[34%] px-6 py-4 font-medium">{t.trader}</th>
              <th
                scope="col"
                className="bg-[var(--color-pebble)] px-6 py-4 font-semibold text-[var(--color-signal-blue)]"
              >
                {t.kiq}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-hairline)]">
            {t.rows.map((r) => (
              <tr key={r.param}>
                <th scope="row" className="px-6 py-5 text-[16px] font-semibold leading-[1.4]">
                  {r.param}
                </th>
                <td className="px-6 py-5">
                  <span className="flex items-center gap-2.5 text-[16px] leading-[1.4] text-[var(--color-slate-gray)]">
                    <X aria-hidden className="size-4 shrink-0 text-[var(--color-mist-gray)]" strokeWidth={2.5} />
                    {r.trader}
                  </span>
                </td>
                <td className="bg-[var(--color-pebble)] px-6 py-5">
                  <span className="flex items-center gap-2.5 text-[16px] font-semibold leading-[1.4]">
                    <Check aria-hidden className="size-4 shrink-0 text-[var(--color-signal-blue)]" strokeWidth={2.5} />
                    {r.kiq}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Мобила: без горизонтального скролла */}
      <ul className="space-y-4 md:hidden">
        {t.rows.map((r) => (
          <li key={r.param}>
            <Card className="p-5">
              <div className="text-[12px] font-semibold uppercase leading-[1.5] text-[var(--color-slate-gray)]">
                {r.param}
              </div>
              <div className="mt-3 flex items-start gap-2.5">
                <X aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-mist-gray)]" strokeWidth={2.5} />
                <div>
                  <div className="text-[12px] leading-[1.5] text-[var(--color-slate-gray)]">{t.trader}</div>
                  <div className="text-[16px] leading-[1.4] text-[var(--color-slate-gray)]">{r.trader}</div>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-2.5 rounded-[8px] bg-[var(--color-pebble)] p-3">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-signal-blue)]" strokeWidth={2.5} />
                <div>
                  <div className="text-[12px] font-medium leading-[1.5] text-[var(--color-signal-blue)]">{t.kiq}</div>
                  <div className="text-[16px] font-semibold leading-[1.4]">{r.kiq}</div>
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
