import type { Brand } from "@/lib/b2b/constants";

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
