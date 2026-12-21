import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/b2b/ui/chrome";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/b2b/constants";
import { href, type Lang } from "@/lib/site/config";
import { ui } from "@/lib/site/i18n";

/** Подвал — тёмная панель Ink Navy со слоганом и колонками ссылок. */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const nav = t.nav;
  const services = nav.find((n) => n.path === "/services")?.children ?? [];
  const clients = nav.find((n) => n.path === "/clients")?.children ?? [];
  const company = nav.filter((n) => !n.children);

  const col = (title: string, links: { label: string; path: string }[]) => (
    <div>
      <div className="text-[15px] font-semibold text-[var(--color-paper)]">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.path}>
            <Link href={href(lang, l.path)} className="text-[14px] text-[var(--color-mist-gray)] transition-colors hover:text-[var(--color-paper)]">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="px-3 pb-3 pt-8 sm:px-4 sm:pb-4">
      <div className="rounded-[32px] bg-[var(--color-ink-navy)] text-[var(--color-paper)]">
        <Container className="grid gap-12 pb-10 pt-14 lg:grid-cols-[1.2fr_2fr] lg:pt-20">
          <div className="flex flex-col justify-between gap-10">
            <p className="max-w-[360px] text-[36px] font-semibold leading-[1.15] lg:text-[44px]">{t.footer.slogan}</p>
            <div>
              <Link href={href(lang, "/")} aria-label="KIQ Labs Global">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/logo-light.webp" alt="KIQ Labs Global" width={835} height={562} className="h-12 w-auto" />
              </Link>
              <ul className="mt-6 space-y-2 text-[14px]">
                <li>
                  <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-[var(--color-mist-gray)]">
                    <Phone aria-hidden className="size-4" />
                    {PHONE}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-[var(--color-mist-gray)]">
                    <Mail aria-hidden className="size-4" />
                    {EMAIL}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-[var(--color-mist-gray)]">
                  <MapPin aria-hidden className="size-4" />
                  {t.footer.offices}
                </li>
              </ul>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {col(t.footer.company, company)}
            {col(t.footer.services, services)}
            {col(t.footer.clients, clients)}
          </div>
        </Container>
        <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-[13px] text-[var(--color-mist-gray)] sm:flex-row sm:items-center sm:justify-between">
          <Link href={lang === "en" ? "/" : "/en"} hrefLang={lang === "en" ? "ru" : "en"} className="hover:text-[var(--color-paper)]">
            🌐 {t.langSwitch}
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={href(lang, "/privacy")} className="hover:text-[var(--color-paper)]">
              {t.footer.privacy}
            </Link>
            <span>{t.footer.rights}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
