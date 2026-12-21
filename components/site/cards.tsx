import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/b2b/ui/card";
import type { Brand } from "@/lib/b2b/constants";
import type { SiteBrand } from "@/lib/site/brands";
import { href, type Lang } from "@/lib/site/config";
import type { Market } from "@/lib/site/content/markets";
import { marketMap } from "@/lib/site/map";
import { MarketsMap } from "./markets-map";

/**
 * Логотип бренда, выровненный по площади (как в ленте брендов): вытянутые
 * логотипы не выглядят крупнее компактных. Белые SVG перекрашиваются маской.
 */
export function BrandLogo({ brand, name, area = 3600, maxH = 44 }: { brand?: Brand; name: string; area?: number; maxH?: number }) {
  if (!brand?.logo || !brand.ratio) {
    return <span className="text-[18px] font-bold text-[var(--color-ink-navy)]">{name}</span>;
  }
  const h = Math.round(Math.min(Math.sqrt(area / brand.ratio), maxH));
  const w = Math.round(h * brand.ratio);
  if (brand.tint) {
    const mask = `url(${brand.logo}) center / contain no-repeat`;
    return <span role="img" aria-label={name} className="block" style={{ width: w, height: h, background: brand.tint, WebkitMask: mask, mask }} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={brand.logo} alt={name} width={w} height={h} loading="lazy" style={{ width: w, height: h }} />;
}

export function BrandCard({ lang, b }: { lang: Lang; b: SiteBrand }) {
  return (
    <Link href={href(lang, `/brands/${b.slug}`)} className="group block h-full">
      <Card className="flex h-full flex-col transition-colors group-hover:border-[var(--color-signal-blue)]">
        <div className="flex h-14 items-center">
          <BrandLogo brand={b.logo} name={b.name} />
        </div>
        <h3 className="mt-5 text-[18px] font-semibold leading-[1.4]">{b.name}</h3>
        {b.country && <p className="text-[14px] text-[var(--color-slate-gray)]">{b.country}</p>}
        {b.categories.length > 0 && (
          <p className="mt-3 text-[14px] leading-[1.5] text-[var(--color-slate-gray)]">{b.categories.slice(0, 4).join(" · ")}</p>
        )}
        <ArrowRight aria-hidden className="mt-auto size-4 self-end text-[var(--color-signal-blue)] transition-transform group-hover:translate-x-0.5" />
      </Card>
    </Link>
  );
}

export function BrandsGrid({ lang, brands }: { lang: Lang; brands: readonly SiteBrand[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {brands.map((b) => (
        <li key={b.slug}>
          <BrandCard lang={lang} b={b} />
        </li>
      ))}
    </ul>
  );
}

export function MarketCard({ lang, m }: { lang: Lang; m: Market }) {
  const regime = m.facts[0]?.value;
  return (
    <Link href={href(lang, `/markets/${m.slug}`)} className="group block h-full">
      <Card className="flex h-full items-center gap-4 p-5 transition-colors group-hover:border-[var(--color-signal-blue)]">
        <span aria-hidden className="text-[32px] leading-none">
          {m.flag}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[18px] font-semibold leading-[1.3]">{m.name}</span>
          {regime && <span className="block text-[13px] leading-[1.4] text-[var(--color-slate-gray)]">{regime}</span>}
        </span>
        <ArrowRight aria-hidden className="size-4 shrink-0 text-[var(--color-signal-blue)] transition-transform group-hover:translate-x-0.5" />
      </Card>
    </Link>
  );
}

export function MarketsGrid({ lang, markets }: { lang: Lang; markets: readonly Market[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {markets.map((m) => (
        <li key={m.slug}>
          <MarketCard lang={lang} m={m} />
        </li>
      ))}
    </ul>
  );
}

/** Карта рынков с готовыми контурами стран (считаются на сервере). */
export function MarketsMapBlock({ lang, markets }: { lang: Lang; markets: readonly Market[] }) {
  const { shapes, pins } = marketMap();
  return (
    <MarketsMap
      shapes={shapes}
      pins={pins}
      legend={lang === "en" ? `Active markets · ${markets.length}` : `Активные рынки · ${markets.length}`}
      markets={markets.map((m) => ({ code: m.code, name: m.name, flag: m.flag, note: m.facts[0]?.value ?? "", href: href(lang, `/markets/${m.slug}`) }))}
    />
  );
}
