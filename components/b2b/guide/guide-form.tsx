"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Download } from "lucide-react";
import { Button, ButtonLink } from "@/components/b2b/ui/button";
import { Card } from "@/components/b2b/ui/card";
import {
  Field,
  Input,
  PhoneInput,
  Select,
  fullPhone,
  isPhoneValid,
  type DialChoice,
} from "@/components/b2b/ui/form-controls";
import { FACTS, GUIDE_BUSINESS_TYPES, PHONE, optionLabel } from "@/lib/b2b/constants";
import { detectCountry, type CountryCode } from "@/lib/b2b/countries";
import type { B2BLang } from "@/lib/b2b/i18n";
import { getAttribution, getMetaCookies } from "@/lib/b2b/attribution";
import { submitLead } from "@/lib/lead";

type FieldKey = "company" | "businessType" | "email" | "phone";
type Errors = Partial<Record<FieldKey, string>>;
const ORDER: FieldKey[] = ["company", "businessType", "email", "phone"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEXT = {
  ru: {
    errors: {
      company: "Укажите название компании",
      businessType: "Выберите тип бизнеса",
      email: "Укажите рабочий email",
      phone: "Проверьте номер телефона",
    },
    ready: "Гайд готов",
    download: "Скачать PDF",
    upsellTitle: "Хотите такой же расчёт по вашим SKU?",
    upsellBody: (priceIn: string) => `Персональный прайс за ${priceIn}`,
    upsellCta: "Рассчитать закупку",
    company: "Компания",
    businessType: "Тип бизнеса",
    choose: "Выберите",
    email: "Рабочий email",
    phone: "Телефон или WhatsApp",
    sendError: `Не удалось отправить форму. Попробуйте ещё раз или позвоните: ${PHONE}.`,
    sending: "Отправляем…",
    submit: "Получить гайд",
    note: "Ссылка на PDF появится сразу после отправки.",
  },
  en: {
    errors: {
      company: "Enter your company name",
      businessType: "Select your business type",
      email: "Enter your work email",
      phone: "Check your phone number",
    },
    ready: "Your guide is ready",
    download: "Download PDF",
    upsellTitle: "Want the same breakdown for your SKUs?",
    upsellBody: (priceIn: string) => `A personal price list in ${priceIn}`,
    upsellCta: "Get a purchase estimate",
    company: "Company",
    businessType: "Business type",
    choose: "Select",
    email: "Work email",
    phone: "Phone or WhatsApp",
    sendError: `We couldn't send the form. Please try again or call us: ${PHONE}.`,
    sending: "Sending…",
    submit: "Get the guide",
    note: "The PDF link appears right after you submit.",
  },
} satisfies Record<B2BLang, unknown>;

export function GuideForm({
  lang,
  countryCode,
  countryName,
  pdfUrl,
  guideTitle,
  inquiry,
  quizHref,
}: {
  lang: B2BLang;
  countryCode?: CountryCode;
  /** Страна для заявки (по-русски). */
  countryName: string;
  pdfUrl: string;
  /** Название гайда на языке страницы. */
  guideTitle: string;
  /** Название гайда для заявки (по-русски). */
  inquiry: string;
  quizHref: string;
}) {
  const t = TEXT[lang];
  const typeOptions = GUIDE_BUSINESS_TYPES.map((v) => ({ value: v, label: optionLabel(v, lang) }));
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [email, setEmail] = useState("");
  const [dial, setDial] = useState<DialChoice>(countryCode ?? "other");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  // Без ?country код телефона — по часовому поясу браузера, а не одна страна по умолчанию.
  useEffect(() => {
    if (countryCode) return;
    const detected = detectCountry();
    if (detected) setDial((d) => (d === "other" ? detected : d));
  }, [countryCode]);

  useEffect(() => {
    if (status === "done") doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const clear = (k: FieldKey) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e: Errors = {};
    if (!company.trim()) e.company = t.errors.company;
    if (!businessType) e.businessType = t.errors.businessType;
    if (!EMAIL_RE.test(email.trim())) e.email = t.errors.email;
    if (!isPhoneValid(dial, phone)) e.phone = t.errors.phone;
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) {
      document.getElementById(`gf-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const utm = Object.fromEntries(
      Object.entries(getAttribution()).filter(([, v]) => v),
    ) as Record<string, string>;
    const { fbp, fbc } = getMetaCookies();
    const res = await submitLead(
      {
        source: "b2b-guide",
        inquiry,
        company: company.trim(),
        role: businessType,
        email: email.trim(),
        phone: fullPhone(dial, phone),
        country: countryName,
        countryCode: countryCode ?? "",
        utm,
        fbp,
        fbc,
        locale: lang,
      },
      { contentName: "guide" },
    );
    setStatus(res.ok ? "done" : "error");
  };

  if (status === "done") {
    return (
      <div ref={doneRef} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="p-6 sm:p-8">
          <CircleCheck aria-hidden className="size-10 text-[var(--color-signal-blue)]" strokeWidth={1.5} />
          <h3 className="mt-4 text-[28px] font-semibold leading-[1.4]">{t.ready}</h3>
          <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">{guideTitle}</p>
          <ButtonLink href={pdfUrl} target="_blank" rel="noopener" size="lg" full className="mt-6">
            <Download aria-hidden className="size-5" strokeWidth={2} />
            {t.download}
          </ButtonLink>
        </Card>
        {/* Вторая кнопка — в отдельной карточке: синяя и тёмная CTA рядом конкурируют (Don'ts). */}
        <div className="rounded-[24px] bg-[var(--color-badge-fill)] p-6 sm:p-8">
          <h3 className="text-[24px] font-semibold leading-[1.4] text-[var(--color-ink-navy)]">
            {t.upsellTitle}
          </h3>
          <p className="mt-2 text-[16px] leading-[1.5] text-[var(--color-deep-cobalt)]">
            {t.upsellBody(FACTS[lang].priceIn)}
          </p>
          <ButtonLink href={quizHref} variant="dark" size="lg" full className="mt-6">
            {t.upsellCta}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <Card className="p-5 sm:p-8">
      <form noValidate onSubmit={onSubmit} className="space-y-5">
        <Field label={t.company} htmlFor="gf-company" error={errors.company}>
          <Input
            id="gf-company"
            autoComplete="organization"
            value={company}
            invalid={!!errors.company}
            onChange={(e) => {
              setCompany(e.target.value);
              clear("company");
            }}
          />
        </Field>
        <Field label={t.businessType} htmlFor="gf-businessType" error={errors.businessType}>
          <Select
            id="gf-businessType"
            placeholder={t.choose}
            options={typeOptions}
            value={businessType}
            invalid={!!errors.businessType}
            onChange={(e) => {
              setBusinessType(e.target.value);
              clear("businessType");
            }}
          />
        </Field>
        <Field label={t.email} htmlFor="gf-email" error={errors.email}>
          <Input
            id="gf-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            invalid={!!errors.email}
            onChange={(e) => {
              setEmail(e.target.value);
              clear("email");
            }}
          />
        </Field>
        <Field label={t.phone} htmlFor="gf-phone" error={errors.phone}>
          <PhoneInput
            lang={lang}
            id="gf-phone"
            dial={dial}
            onDialChange={(d) => {
              setDial(d);
              setPhone("");
              clear("phone");
            }}
            value={phone}
            invalid={!!errors.phone}
            onChange={(v) => {
              setPhone(v);
              clear("phone");
            }}
          />
        </Field>

        {status === "error" && (
          <p role="alert" className="text-[14px] leading-[1.5] text-[var(--color-error)]">
            {t.sendError}
          </p>
        )}

        <Button type="submit" size="lg" full disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit}
        </Button>
        <p className="text-center text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
          {t.note}
        </p>
      </form>
    </Card>
  );
}
