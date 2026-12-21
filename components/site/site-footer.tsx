import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/b2b/ui/chrome";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/b2b/constants";
import { href, type Lang } from "@/lib/site/config";
import { ui } from "@/lib/site/i18n";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const nav = t.nav;
  const services = nav.find((n) => n.path === "/services")?.children ?? [];
  const clients = nav.find((n) => n.path === "/clients")?.children ?? [];
  const company = nav.filter((n) => !n.children);

  const col = (title: string, links: { label: string; path: string }[]) => (
    <div>
      <div className="text-[14px] font-bold uppercase tracking-[0.04em] text-[var(--color-slate-gray)]">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.path}>
            <Link
              href={href(lang, l.path)}
              className="text-[15px] font-medium text-[var(--color-ink-navy)] transition-colors hover:text-[var(--color-signal-blue)]"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-cloud)]">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href={href(lang, "/")} aria-label="KIQ Labs Global">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/logo-dark.webp" alt="KIQ Labs Global" width={835} height={562} className="h-10 w-auto" />
          </Link>
          <p className="mt-4 max-w-[320px] text-[15px] leading-[1.5] text-[var(--color-slate-gray)]">{t.footer.tagline}</p>
          <ul className="mt-5 space-y-2 text-[15px] font-semibold">
            <li>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-[var(--color-signal-blue)]">
                <Phone aria-hidden className="size-4" />
                {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-[var(--color-signal-blue)]">
                <Mail aria-hidden className="size-4" />
                {EMAIL}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 font-medium text-[var(--color-slate-gray)]">
              <MapPin aria-hidden className="size-4" />
              {t.footer.offices}
            </li>
          </ul>
        </div>
        {col(t.footer.company, company)}
        {col(t.footer.services, services)}
        {col(t.footer.clients, clients)}
      </Container>
      <div className="border-t border-[var(--color-hairline)]">
        <Container className="flex flex-col gap-3 py-6 text-[14px] text-[var(--color-slate-gray)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <div className="flex gap-5">
            <Link href={href(lang, "/privacy")} className="hover:text-[var(--color-ink-navy)]">
              {t.footer.privacy}
            </Link>
            <Link href={lang === "en" ? "/" : "/en"} hrefLang={lang === "en" ? "ru" : "en"} className="hover:text-[var(--color-ink-navy)]">
              {t.langSwitch}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
