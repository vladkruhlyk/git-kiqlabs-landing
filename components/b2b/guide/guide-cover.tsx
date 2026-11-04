import { Badge, Card } from "@/components/b2b/ui/card";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { Logo } from "@/components/b2b/ui/chrome";
import type { B2BLang } from "@/lib/b2b/i18n";

const TEXT = {
  ru: { badge: "KIQ Labs · Гайд", kicker: "Гайд 2026 · 14 страниц", topics: "Документы · Сроки · Себестоимость" },
  en: { badge: "KIQ Labs · Guide", kicker: "Guide 2026 · 14 pages", topics: "Documents · Lead times · Landed cost" },
} satisfies Record<B2BLang, unknown>;

/**
 * Обложка гайда, свёрстанная компонентом (картинки обложки нет):
 * белый лист с лёгким наклоном и пятнами позади.
 */
export function GuideCover({ lang, title }: { lang: B2BLang; title: string }) {
  const t = TEXT[lang];
  return (
    <BlobbedVisual className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
      <div className="-rotate-3">
        <Card variant="product" className="flex aspect-[3/4] flex-col p-7 sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <Logo className="h-8" />
            <Badge>{t.badge}</Badge>
          </div>
          <div className="mt-auto">
            <div className="text-[12px] font-semibold uppercase leading-[1.5] text-[var(--color-slate-gray)]">
              {t.kicker}
            </div>
            <div className="mt-3 text-[28px] font-bold leading-[1.21] text-balance">{title}</div>
            <div className="mt-6 border-t border-[var(--color-hairline)] pt-4 text-[14px] font-medium leading-[1.4] text-[var(--color-slate-gray)]">
              {t.topics}
            </div>
          </div>
        </Card>
      </div>
    </BlobbedVisual>
  );
}
