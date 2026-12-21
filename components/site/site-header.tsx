"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { buttonClass } from "@/components/b2b/ui/button";
import { Container } from "@/components/b2b/ui/chrome";
import { PHONE, PHONE_HREF } from "@/lib/b2b/constants";
import { href, type Lang } from "@/lib/site/config";
import { ui } from "@/lib/site/i18n";
import { cn } from "@/lib/utils";
import { IconTile } from "./icons";

/**
 * Адрес этой же страницы на другом языке. Статьи пока есть не на всех языках,
 * поэтому с русской статьи переключатель ведёт в английскую ленту.
 */
function alternate(pathname: string, lang: Lang): string {
  if (lang === "en") return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  if (/^\/insights\/[^/]+$/.test(pathname)) return "/en/insights";
  return href("en", pathname);
}

export function SiteHeader({ lang }: { lang: Lang }) {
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
      <header className="sticky top-0 z-50 border-b border-[var(--color-hairline)]/70 bg-[var(--color-paper)]/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-6">
          <Link href={href(lang, "/")} aria-label="KIQ Labs Global" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/logo-dark.webp"
              alt="KIQ Labs Global"
              width={835}
              height={562}
              className="h-9 w-auto select-none"
              draggable={false}
            />
          </Link>

          <nav aria-label={lang === "en" ? "Main" : "Основное меню"} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {t.nav.map((item) => (
                <li key={item.path} className="group relative">
                  <Link
                    href={href(lang, item.path)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-[8px] px-3 py-2 text-[15px] font-semibold transition-colors hover:text-[var(--color-signal-blue)]",
                      isActive(item.path) ? "text-[var(--color-signal-blue)]" : "text-[var(--color-ink-navy)]",
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown aria-hidden className="size-4 transition-transform group-hover:rotate-180" />
                    )}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="w-[380px] rounded-[20px] border border-[var(--color-hairline)] bg-[var(--color-paper)] p-3 b2b-shadow-product">
                        {item.children.map((c) => (
                          <li key={c.path}>
                            <Link
                              href={href(lang, c.path)}
                              className="flex items-start gap-3 rounded-[14px] p-3 transition-colors hover:bg-[var(--color-pebble)]"
                            >
                              {c.icon && <IconTile name={c.icon} className="size-10 rounded-[10px] [&>svg]:size-5" />}
                              <span>
                                <span className="block text-[15px] font-semibold leading-[1.4] text-[var(--color-ink-navy)]">
                                  {c.label}
                                </span>
                                {c.desc && (
                                  <span className="block text-[13px] leading-[1.4] text-[var(--color-slate-gray)]">
                                    {c.desc}
                                  </span>
                                )}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={alternate(pathname, lang)}
              hrefLang={lang === "en" ? "ru" : "en"}
              aria-label={t.langSwitch}
              className="rounded-[8px] px-2.5 py-2 text-[14px] font-bold text-[var(--color-ink-navy)] transition-colors hover:bg-[var(--color-pebble)]"
            >
              {t.langShort}
            </Link>
            <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "dark", size: "md", className: "hidden text-[15px] sm:inline-flex" })}>
              {t.cta}
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.close : t.menu}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-[8px] text-[var(--color-ink-navy)] hover:bg-[var(--color-pebble)] xl:hidden"
            >
              {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            </button>
          </div>
        </Container>
      </header>

      {/* Мобильное меню: на всю высоту под шапкой. Вне <header>: backdrop-blur
          шапки сделал бы её контейнером для fixed, и панель схлопнулась бы. */}
      {open && (
        <div id="site-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-[var(--color-paper)] xl:hidden">
          <Container className="py-6">
            <ul className="divide-y divide-[var(--color-hairline)]">
              {t.nav.map((item) => (
                <li key={item.path} className="py-3">
                  <Link
                    href={href(lang, item.path)}
                    className={cn(
                      "block py-1 text-[20px] font-semibold",
                      isActive(item.path) ? "text-[var(--color-signal-blue)]" : "text-[var(--color-ink-navy)]",
                    )}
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
            <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "dark", size: "lg", full: true, className: "mt-6" })}>
              {t.cta}
            </Link>
            <a
              href={PHONE_HREF}
              className="mt-4 flex items-center justify-center gap-2 text-[16px] font-semibold text-[var(--color-ink-navy)]"
            >
              <Phone aria-hidden className="size-4" />
              {PHONE}
            </a>
          </Container>
        </div>
      )}
    </>
  );
}
