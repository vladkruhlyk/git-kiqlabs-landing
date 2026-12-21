import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Accordion } from "@/components/b2b/ui/accordion";
import { ProductCluster } from "@/components/b2b/ui/bottles";
import { buttonClass } from "@/components/b2b/ui/button";
import { Badge, Card } from "@/components/b2b/ui/card";
import { Container, Section, SectionHeader } from "@/components/b2b/ui/chrome";
import type { ArticleSummary } from "@/lib/site/articles";
import { href, type Lang } from "@/lib/site/config";
import type { IconName, Point, QA } from "@/lib/site/content/types";
import { INSIGHTS_INDEX } from "@/lib/site/content/pages";
import { ui } from "@/lib/site/i18n";
import { breadcrumbLd, faqLd, type Crumb } from "@/lib/site/schema";
import { cn } from "@/lib/utils";
import { IconTile } from "./icons";
import { JsonLd } from "./json-ld";

/* ─────────── Хлебные крошки (+ BreadcrumbList) ─────────── */

export function Breadcrumbs({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const all: Crumb[] = [{ name: ui(lang).home, path: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbLd(lang, all)} />
      <nav aria-label={lang === "en" ? "Breadcrumbs" : "Хлебные крошки"}>
        <ol className="flex flex-wrap items-center gap-1 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight aria-hidden className="size-3.5 text-[var(--color-mist-gray)]" />}
              {i < all.length - 1 ? (
                <Link href={href(lang, c.path)} className="hover:text-[var(--color-signal-blue)]">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-[var(--color-ink-navy)]">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/* ─────────── Первый экран страницы ─────────── */

/** Надзаголовок капсом над заголовком секции. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("site-eyebrow", className)}>{children}</p>;
}

export function Checks({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium leading-[1.4] text-[var(--color-slate-gray)]", className)}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <Check aria-hidden className="size-4 shrink-0 text-[var(--color-signal-blue)]" strokeWidth={2.5} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function PageHero({
  lang,
  crumbs,
  kicker,
  title,
  lead,
  highlights,
  actions,
  visual,
}: {
  lang: Lang;
  crumbs?: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  highlights?: readonly string[];
  actions?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative pb-12 pt-4 lg:pb-16 lg:pt-6">
      <Container>
        {crumbs && <Breadcrumbs lang={lang} crumbs={crumbs} />}
        <div
          className={cn(
            "site-soft-gradient mt-4 grid grid-cols-1 items-center gap-12 rounded-[32px] px-6 py-10 sm:px-10 lg:mt-5 lg:px-14 lg:py-16",
            visual && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16",
          )}
        >
          <div className={cn(!visual && "max-w-[860px]")}>
            <Eyebrow>{kicker}</Eyebrow>
            <h1 className="b2b-display mt-4 text-balance">{title}</h1>
            <p className="b2b-lead mt-5 max-w-[640px]">{lead}</p>
            {highlights && highlights.length > 0 && <Checks items={highlights} className="mt-6" />}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </div>
          {visual}
        </div>
      </Container>
    </section>
  );
}

export function PrimaryCta({ lang, label, className }: { lang: Lang; label?: string; className?: string }) {
  return (
    <Link href={`${href(lang, "/contacts")}#form`} className={buttonClass({ variant: "dark", size: "lg", className: cn("w-full sm:w-auto", className) })}>
      {label ?? ui(lang).cta}
    </Link>
  );
}

export function SecondaryLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link href={to} className={buttonClass({ variant: "outline", size: "lg", className: "w-full sm:w-auto" })}>
      {children}
    </Link>
  );
}

/* ─────────── Карточки ─────────── */

/** Сетка карточек: иконка, заголовок, текст; с ссылкой — вся карточка кликабельна. */
export function PointsGrid({
  points,
  cols = 3,
  lang,
}: {
  points: readonly (Point & { icon?: IconName; href?: string })[];
  cols?: 2 | 3 | 4;
  lang?: Lang;
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={cn("grid gap-4", grid)}>
      {points.map((p) => {
        const body = (
          <Card className={cn("flex h-full flex-col", p.href && "transition-colors group-hover:border-[var(--color-signal-blue)]")}>
            {p.icon && <IconTile name={p.icon} className="mb-5" />}
            <h3 className="text-[20px] font-semibold leading-[1.4]">{p.title}</h3>
            <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">{p.body}</p>
            {p.href && lang && (
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-[var(--color-signal-blue)]">
                {ui(lang).readMore}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            )}
          </Card>
        );
        return (
          <li key={p.title}>
            {p.href ? (
              <Link href={p.href} className="group block h-full">
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function StatsGrid({ stats }: { stats: readonly { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <li key={s.label}>
          <Card className="h-full p-5 lg:p-6">
            <div className="text-[24px] font-bold leading-[1.21] lg:text-[38px]">{s.value}</div>
            <div className="mt-2 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">{s.label}</div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ steps }: { steps: readonly Point[] }) {
  return (
    <ol className={cn("grid gap-8 sm:grid-cols-2", steps.length >= 4 ? "lg:grid-cols-4 lg:gap-6" : "lg:grid-cols-3")}>
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="grid size-10 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[16px] font-bold text-[var(--color-deep-cobalt)]">
            {i + 1}
          </span>
          <h3 className="mt-4 text-[20px] font-semibold leading-[1.4]">{s.title.replace(/^\d+\.\s*/, "")}</h3>
          <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ─────────── FAQ (+ FAQPage) ─────────── */

export function FaqSection({ lang, items, title }: { lang: Lang; items: readonly QA[]; title?: string }) {
  return (
    <Section>
      <JsonLd data={faqLd(items)} />
      <Eyebrow className="text-center">{lang === "en" ? "FAQ" : "Вопросы и ответы"}</Eyebrow>
      <SectionHeader title={title ?? ui(lang).faq} className="mt-4" />
      <div className="mx-auto mt-10 max-w-[800px]">
        <Accordion items={items} />
      </div>
    </Section>
  );
}

/* ─────────── Призыв к заявке ─────────── */

export function CtaBand({ lang, title, body, button }: { lang: Lang; title?: string; body?: string; button?: string }) {
  const t = ui(lang).ctaBand;
  return (
    <Section className="pb-4 lg:pb-6">
      <div className="text-center">
        <Eyebrow>{lang === "en" ? "Get started" : "Начать работу"}</Eyebrow>
        <h2 className="b2b-h2 mx-auto mt-4 max-w-[760px] text-balance">{title ?? t.title}</h2>
        <p className="b2b-lead mx-auto mt-4 max-w-[600px]">{body ?? t.body}</p>
        <PrimaryCta lang={lang} label={button ?? t.button} className="mt-8" />
        <p className="mt-4 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">{ui(lang).onlyB2B}</p>
      </div>
      <div className="site-hero-gradient relative mx-auto mt-12 overflow-hidden rounded-[32px] px-6 pt-10 sm:px-16">
        <ProductCluster
          className="mx-auto w-full max-w-[560px]"
          ids={["solgar-coq10", "vitamin-d3", "solgar-vitamin-d3", "now-magnesium-citrate", "triple-zinc", "solgar-vitamin-c", "now-vitamin-d3"]}
        />
      </div>
    </Section>
  );
}

/* ─────────── Статьи ─────────── */

const DATE_FMT = {
  ru: new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
};

export function formatDate(lang: Lang, iso: string): string {
  return DATE_FMT[lang].format(new Date(`${iso}T00:00:00Z`));
}

export function ArticleCard({ lang, a }: { lang: Lang; a: ArticleSummary }) {
  const t = INSIGHTS_INDEX[lang];
  return (
    <Link href={href(a.lang, `/insights/${a.slug}`)} hrefLang={a.lang} className="group block h-full">
      <Card className="flex h-full flex-col transition-colors group-hover:border-[var(--color-signal-blue)]">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{t.categories[a.category]}</Badge>
          {a.lang !== lang && <Badge className="bg-[var(--color-pebble)] text-[var(--color-slate-gray)]">{t.ruOnly}</Badge>}
        </div>
        <h3 className="mt-4 text-[20px] font-semibold leading-[1.35] text-balance">{a.title}</h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-[1.5] text-[var(--color-slate-gray)]">{a.description}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-[14px] text-[var(--color-slate-gray)]">
          <span>
            {a.readingMinutes} {ui(lang).minRead}
          </span>
          <ArrowRight aria-hidden className="size-4 text-[var(--color-signal-blue)] transition-transform group-hover:translate-x-0.5" />
        </div>
      </Card>
    </Link>
  );
}

export function ArticlesGrid({ lang, articles }: { lang: Lang; articles: readonly ArticleSummary[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <li key={a.slug}>
          <ArticleCard lang={lang} a={a} />
        </li>
      ))}
    </ul>
  );
}

/** Заголовок секции слева + ссылка «все …» справа. */
export function RowHeader({
  title,
  lead,
  link,
  eyebrow,
}: {
  title: string;
  lead?: string;
  link?: { to: string; label: string };
  eyebrow?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-[720px]">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="b2b-h2 text-balance">{title}</h2>
        {lead && <p className="b2b-lead mt-3">{lead}</p>}
      </div>
      {link && (
        <Link
          href={link.to}
          className="inline-flex shrink-0 items-center gap-1.5 text-[16px] font-semibold text-[var(--color-signal-blue)] hover:underline"
        >
          {link.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}
