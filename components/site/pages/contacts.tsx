import { Building2, Mail, Phone, Warehouse } from "lucide-react";
import { Card } from "@/components/b2b/ui/card";
import { Container, Section } from "@/components/b2b/ui/chrome";
import { LeadForm } from "@/components/b2b/landing/lead-form";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/b2b/constants";
import type { Lang } from "@/lib/site/config";
import { CONTACTS, PRIVACY } from "@/lib/site/content/pages";
import { pageMetadata } from "@/lib/site/seo";
import { organizationLd } from "@/lib/site/schema";
import { Breadcrumbs, PageHero } from "../blocks";
import { JsonLd } from "../json-ld";

export function contactsMetadata(lang: Lang) {
  const t = CONTACTS[lang];
  return pageMetadata({ lang, path: "/contacts", title: t.metaTitle, description: t.metaDescription, absoluteTitle: true });
}

export function ContactsPage({ lang }: { lang: Lang }) {
  const t = CONTACTS[lang];
  const row = (icon: React.ReactNode, label: string, value: React.ReactNode) => (
    <div className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[var(--color-pebble)] text-[var(--color-signal-blue)]">{icon}</span>
      <div>
        <div className="text-[13px] text-[var(--color-slate-gray)]">{label}</div>
        <div className="text-[16px] font-semibold leading-[1.5]">{value}</div>
      </div>
    </div>
  );
  return (
    <main>
      <JsonLd data={organizationLd(lang)} />
      <PageHero lang={lang} crumbs={[{ name: t.kicker, path: "/contacts" }]} kicker={t.kicker} title={t.title} lead={t.lead} />
      <Section id="form" className="scroll-mt-20 pt-0 lg:pt-0">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div>
            <h2 className="sr-only">{t.formTitle}</h2>
            <LeadForm lang={lang} source="site" />
          </div>
          <Card className="space-y-6 lg:sticky lg:top-24">
            {row(<Phone aria-hidden className="size-5" />, t.phone, <a href={PHONE_HREF} className="hover:text-[var(--color-signal-blue)]">{PHONE}</a>)}
            {row(<Mail aria-hidden className="size-5" />, t.email, <a href={`mailto:${EMAIL}`} className="hover:text-[var(--color-signal-blue)]">{EMAIL}</a>)}
            {row(
              <Building2 aria-hidden className="size-5" />,
              t.offices,
              <ul>
                {t.officeList.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>,
            )}
            {row(<Warehouse aria-hidden className="size-5" />, t.warehouses, t.warehouseList)}
          </Card>
        </div>
      </Section>
    </main>
  );
}

export function privacyMetadata(lang: Lang) {
  const t = PRIVACY[lang];
  return pageMetadata({ lang, path: "/privacy", title: t.metaTitle, description: t.metaDescription });
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = PRIVACY[lang];
  return (
    <main>
      <Container className="pb-16 pt-6 lg:pt-8">
        <Breadcrumbs lang={lang} crumbs={[{ name: t.title, path: "/privacy" }]} />
        <div className="mx-auto mt-10 max-w-[820px]">
          <h1 className="b2b-h2 lg:text-[50px]">{t.title}</h1>
          <p className="mt-3 text-[14px] text-[var(--color-slate-gray)]">{t.updated}</p>
          <div className="site-prose mt-10">
            {t.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
