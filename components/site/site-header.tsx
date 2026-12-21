"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { buttonClass } from "@/components/b2b/ui/button";
import { BOTTLE_IMAGES, PHONE, PHONE_HREF } from "@/lib/b2b/constants";
import { COUNTRIES, type CountryCode } from "@/lib/b2b/countries";
import { BRAND_LOGOS } from "@/lib/site/brand-logos";
import { href, type Lang } from "@/lib/site/config";
import { ui, type NavItem } from "@/lib/site/i18n";
import { MARKET_SLUG_BY_CODE } from "@/lib/site/market-slugs";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./brand-logo";
import { IconTile } from "./icons";

/** Свежая статья для карточки «Новое» в мега-меню (передаёт серверный SiteShell). */
export type FeaturedArticle = { title: string; href: string };

const MARKET_GROUPS: { ru: string; en: string; codes: CountryCode[] }[] = [
  { ru: "Центральная Азия", en: "Central Asia", codes: ["kz", "uz", "tj", "kg"] },
  { ru: "Кавказ", en: "Caucasus", codes: ["az", "ge", "am"] },
  { ru: "Монголия и ОАЭ", en: "Mongolia & UAE", codes: ["mn", "ae"] },
];

/**
 * Адрес этой же страницы на другом языке. Статьи пока есть не на всех языках,
 * поэтому с русской статьи переключатель ведёт в английскую ленту.
 */
function alternate(pathname: string, lang: Lang): string {
  if (lang === "en") return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  if (/^\/insights\/[^/]+$/.test(pathname)) return "/en/insights";
  return href("en", pathname);
}

/** Подпись колонки мега-меню — капсом. */
function ColTitle({ children }: { children: React.ReactNode }) {
  return <div className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-slate-gray)]">{children}</div>;
}

function FeaturedCard({ lang, featured }: { lang: Lang; featured?: FeaturedArticle }) {
  if (!featured) return null;
  const bottle = BOTTLE_IMAGES["solgar-vitamin-c"];
  return (
    <Link href={featured.href} className="group flex w-[260px] shrink-0 flex-col overflow-hidden rounded-[16px] border border-[var(--color-hairline)] bg-[var(--color-paper)]">
      <span className="flex h-[120px] items-end justify-center bg-[var(--color-pebble)] pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bottle.src} alt="" width={bottle.w} height={bottle.h} className="h-[104px] w-auto b2b-shelf-shadow" loading="lazy" />
      </span>
      <span className="p-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-signal-blue)]">
          {lang === "en" ? "New article" : "Новая статья"}
        </span>
        <span className="mt-1.5 block text-[15px] font-semibold leading-[1.35] text-[var(--color-ink-navy)] group-hover:text-[var(--color-signal-blue)]">
          {featured.title}
        </span>
      </span>
    </Link>
  );
}

/** Широкая панель меню: пункты раздела, логотипы брендов или страны по регионам. */
function MegaPanel({ lang, item, featured }: { lang: Lang; item: NavItem; featured?: FeaturedArticle }) {
  let body: React.ReactNode = null;

  if (item.children) {
    body = (
      <div className="min-w-0 flex-1">
        <ColTitle>{item.label}</ColTitle>
        <ul className="grid grid-cols-2 gap-1">
          {item.children.map((c) => (
            <li key={c.path}>
              <Link href={href(lang, c.path)} className="flex items-start gap-3 rounded-[12px] p-3 transition-colors hover:bg-[var(--color-pebble)]">
                {c.icon && <IconTile name={c.icon} className="size-9 rounded-[10px] [&>svg]:size-[18px]" />}
                <span>
                  <span className="block text-[15px] font-semibold leading-[1.35] text-[var(--color-ink-navy)]">{c.label}</span>
                  {c.desc && <span className="mt-0.5 block text-[13px] leading-[1.4] text-[var(--color-slate-gray)]">{c.desc}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  } else if (item.mega === "brands") {
    body = (
      <div className="min-w-0 flex-1">
        <ColTitle>{lang === "en" ? "Brands under direct contracts" : "Бренды с прямыми контрактами"}</ColTitle>
        <ul className="grid grid-cols-5 gap-2">
          {BRAND_LOGOS.map((b) => (
            <li key={b.slug}>
              <Link
                href={href(lang, `/brands/${b.slug}`)}
                aria-label={b.name}
                className="flex h-[64px] items-center justify-center rounded-[12px] border border-[var(--color-hairline)] px-2 transition-colors hover:border-[var(--color-signal-blue)] hover:bg-[var(--color-pebble)]"
              >
                <BrandLogo brand={b.logo} name={b.name} area={1500} maxH={28} />
              </Link>
            </li>
          ))}
        </ul>
        <Link href={href(lang, item.path)} className="mt-3 inline-flex items-center gap-1.5 px-3 text-[14px] font-semibold text-[var(--color-signal-blue)]">
          {lang === "en" ? "All brands" : "Все бренды"} <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    );
  } else if (item.mega === "markets") {
    body = (
      <div className="grid min-w-0 flex-1 grid-cols-3 gap-4">
        {MARKET_GROUPS.map((g) => (
          <div key={g.ru}>
            <ColTitle>{g[lang]}</ColTitle>
            <ul className="space-y-0.5">
              {g.codes.map((code) => {
                const c = COUNTRIES[code];
                return (
                  <li key={code}>
                    <Link
                      href={href(lang, `/markets/${MARKET_SLUG_BY_CODE[code]}`)}
                      className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-[15px] font-semibold text-[var(--color-ink-navy)] transition-colors hover:bg-[var(--color-pebble)]"
                    >
                      <span aria-hidden className="text-[18px] leading-none">
                        {c.flag}
                      </span>
                      {lang === "en" ? c.en.name : c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  if (!body) return null;
  return (
    <div className="flex gap-6 rounded-[20px] border border-[var(--color-hairline)] bg-[var(--color-paper)] p-5 b2b-shadow-product">
      {body}
      <FeaturedCard lang={lang} featured={featured} />
    </div>
  );
}

export function SiteHeader({ lang, featured }: { lang: Lang; featured?: FeaturedArticle }) {
  const t = ui(lang);
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  // Меню закрывается при переходе и не даёт странице прокручиваться под собой.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (path: string) => {
    const full = href(lang, path);
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <>
      {/* Плавающая шапка: белая скруглённая плашка с отступом от краёв */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
        <div className="relative mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-6 rounded-[16px] border border-[var(--color-hairline)]/80 bg-[var(--color-paper)]/95 pl-4 pr-2 b2b-shadow-card backdrop-blur">
          <Link href={href(lang, "/")} aria-label="KIQ Labs Global" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/logo-dark.webp" alt="KIQ Labs Global" width={835} height={562} className="h-8 w-auto select-none" draggable={false} />
          </Link>

          <nav aria-label={lang === "en" ? "Main" : "Основное меню"} className="hidden flex-1 xl:block">
            <ul className="flex items-center gap-0.5">
              {t.nav.map((item) => {
                const hasPanel = !!item.children || !!item.mega;
                return (
                  // Панель позиционируется от всей плашки, поэтому у пункта нет relative.
                  <li key={item.path} className="group">
                    <Link
                      href={href(lang, item.path)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[10px] px-3 py-2 text-[15px] font-medium transition-colors hover:bg-[var(--color-pebble)]",
                        isActive(item.path) ? "text-[var(--color-signal-blue)]" : "text-[var(--color-ink-navy)]",
                      )}
                    >
                      {item.label}
                      {hasPanel && <ChevronDown aria-hidden className="size-4 opacity-60 transition-transform group-hover:rotate-180" />}
                    </Link>
                    {hasPanel && (
                      <div className="invisible absolute inset-x-0 top-full pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <MegaPanel lang={lang} item={item} featured={featured} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href={alternate(pathname, lang)}
              hrefLang={lang === "en" ? "ru" : "en"}
              aria-label={t.langSwitch}
              className="rounded-[10px] px-2.5 py-2 text-[14px] font-bold text-[var(--color-ink-navy)] transition-colors hover:bg-[var(--color-pebble)]"
            >
              {t.langShort}
            </Link>
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 rounded-[10px] bg-[var(--color-pebble)] px-3.5 py-2 text-[14px] font-semibold text-[var(--color-ink-navy)] transition-colors hover:bg-[var(--color-hairline)] 2xl:inline-flex"
            >
              <Phone aria-hidden className="size-4" />
              {PHONE}
            </a>
            <Link
              href={`${href(lang, "/contacts")}#form`}
              className={buttonClass({ variant: "primary", size: "md", className: "hidden rounded-[10px] py-2 text-[14px] sm:inline-flex" })}
            >
              {t.cta}
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.close : t.menu}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-[10px] text-[var(--color-ink-navy)] hover:bg-[var(--color-pebble)] xl:hidden"
            >
              {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню на всю высоту под шапкой. Вне <header>: backdrop-blur
          плашки сделал бы её контейнером для fixed, и панель схлопнулась бы. */}
      {open && (
        <div id="site-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-[var(--color-paper)] xl:hidden">
          <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
            <ul className="divide-y divide-[var(--color-hairline)]">
              {t.nav.map((item) => (
                <li key={item.path} className="py-3">
                  <Link
                    href={href(lang, item.path)}
                    className={cn("block py-1 text-[20px] font-semibold", isActive(item.path) ? "text-[var(--color-signal-blue)]" : "text-[var(--color-ink-navy)]")}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-1 space-y-1 pl-3">
                      {item.children.map((c) => (
                        <li key={c.path}>
                          <Link href={href(lang, c.path)} className="block py-1.5 text-[16px] text-[var(--color-slate-gray)]">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "primary", size: "lg", full: true, className: "mt-6" })}>
              {t.cta}
            </Link>
            <a href={PHONE_HREF} className="mt-4 flex items-center justify-center gap-2 text-[16px] font-semibold text-[var(--color-ink-navy)]">
              <Phone aria-hidden className="size-4" />
              {PHONE}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
