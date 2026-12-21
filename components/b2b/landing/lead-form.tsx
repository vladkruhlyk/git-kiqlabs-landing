"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/b2b/ui/button";
import { Card, InfoNote } from "@/components/b2b/ui/card";
import {
  Field,
  Input,
  PhoneInput,
  Select,
  Textarea,
  fullPhone,
  isPhoneValid,
  type DialChoice,
} from "@/components/b2b/ui/form-controls";
import { OptionCard } from "@/components/b2b/ui/option-card";
import {
  BUSINESS_TYPES,
  LOW_VOLUME,
  PHONE,
  TAG_LOW_VOLUME,
  VOLUMES,
  optionLabel,
} from "@/lib/b2b/constants";
import {
  COUNTRIES,
  COUNTRY_LIST,
  OTHER_FLAG,
  countryName,
  detectCountry,
  phoneLength,
  type CountryCode,
} from "@/lib/b2b/countries";
import type { B2BLang } from "@/lib/b2b/i18n";
import { getAttribution, getMetaCookies } from "@/lib/b2b/attribution";
import { submitLead } from "@/lib/lead";

type FieldKey = "company" | "businessType" | "country" | "volume" | "name" | "email" | "phone";
type Errors = Partial<Record<FieldKey, string>>;

// Порядок полей на экране — для фокуса на первой ошибке.
const ORDER: FieldKey[] = ["company", "businessType", "country", "volume", "name", "email", "phone"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TEXT = {
  ru: {
    errors: {
      company: "Укажите название компании",
      businessType: "Выберите тип бизнеса",
      country: "Выберите страну поставки",
      volume: "Выберите объём закупки",
      name: "Укажите ФИО",
      email: "Укажите рабочий email",
      phone: "Проверьте номер телефона",
    },
    doneTitle: "Заявка принята",
    doneBody:
      "Менеджер свяжется в течение 2 часов. Подготовьте список SKU или категорий — так прайс будет точнее.",
    company: "Компания",
    businessType: "Тип бизнеса",
    choose: "Выберите",
    country: "Страна поставки",
    otherCountry: "Другая",
    volume: "Объём закупки в месяц",
    lowVolume:
      "Минимальный заказ — $5 000 на один бренд. Отправьте заявку — менеджер поможет подобрать позиции под этот объём.",
    name: "ФИО",
    email: "Рабочий email",
    phone: "Телефон",
    comment: "Комментарий или список SKU",
    commentPlaceholder: "Например: NOW Foods D3, Optimum Nutrition Whey",
    sendError: `Не удалось отправить заявку. Попробуйте ещё раз или позвоните: ${PHONE}.`,
    sending: "Отправляем…",
    submit: "Получить B2B-прайс",
    note: "Только для юридических лиц. Ответим в течение 2 часов в рабочее время.",
  },
  en: {
    errors: {
      company: "Enter your company name",
      businessType: "Select your business type",
      country: "Select the destination country",
      volume: "Select your purchase volume",
      name: "Enter your full name",
      email: "Enter your work email",
      phone: "Check your phone number",
    },
    doneTitle: "Request received",
    doneBody:
      "A manager will contact you within 2 hours. Have your list of SKUs or categories ready — it makes the price list more accurate.",
    company: "Company",
    businessType: "Business type",
    choose: "Select",
    country: "Destination country",
    otherCountry: "Other",
    volume: "Monthly purchase volume",
    lowVolume:
      "The minimum order is $5,000 per brand. Send your request anyway — a manager will help you choose items for this volume.",
    name: "Full name",
    email: "Work email",
    phone: "Phone",
    comment: "Comment or SKU list",
    commentPlaceholder: "E.g. NOW Foods D3, Optimum Nutrition Whey",
    sendError: `We couldn't send your request. Please try again or call us: ${PHONE}.`,
    sending: "Sending…",
    submit: "Get the B2B price list",
    note: "Legal entities only. We reply within 2 hours during business hours.",
  },
} satisfies Record<B2BLang, unknown>;

export function LeadForm({
  lang,
  source = "b2b-landing",
}: {
  lang: B2BLang;
  /** Источник заявки: рекламный лендинг или форма корпоративного сайта ("site"). */
  source?: string;
}) {
  const t = TEXT[lang];
  const businessOptions = BUSINESS_TYPES.map((v) => ({ value: v, label: optionLabel(v, lang) }));
  const countryOptions = [
    ...COUNTRY_LIST.map((c) => ({ value: c.code, label: `${c.flag} ${countryName(c, lang)}` })),
    { value: "other", label: `${OTHER_FLAG} ${t.otherCountry}` },
  ];
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [country, setCountry] = useState<"" | CountryCode | "other">("");
  const [volume, setVolume] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // Код телефона без привязки к одной стране: до определения — «Другой».
  const [dial, setDial] = useState<DialChoice>("other");
  const [dialTouched, setDialTouched] = useState(false);
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  // Страна посетителя по часовому поясу браузера — только для кода телефона.
  useEffect(() => {
    const detected = detectCountry();
    if (detected) setDial((d) => (d === "other" ? detected : d));
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const clear = (k: FieldKey) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const onCountry = (v: "" | CountryCode | "other") => {
    setCountry(v);
    clear("country");
    // Код телефона следует за страной, пока его не меняли вручную и номер не начат.
    if (!dialTouched && !phone && v && v !== "other") setDial(v);
  };

  const onDial = (d: DialChoice) => {
    setDial(d);
    setDialTouched(true);
    setPhone((p) => (d === "other" || dial === "other" ? "" : p.slice(0, phoneLength(COUNTRIES[d]))));
    clear("phone");
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!company.trim()) e.company = t.errors.company;
    if (!businessType) e.businessType = t.errors.businessType;
    if (!country) e.country = t.errors.country;
    if (!volume) e.volume = t.errors.volume;
    if (name.trim().length < 2) e.name = t.errors.name;
    if (!EMAIL_RE.test(email.trim())) e.email = t.errors.email;
    if (!isPhoneValid(dial, phone)) e.phone = t.errors.phone;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate();
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) {
      document.getElementById(`lf-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const utm = Object.fromEntries(
      Object.entries(getAttribution()).filter(([, v]) => v),
    ) as Record<string, string>;
    const { fbp, fbc } = getMetaCookies();
    const res = await submitLead({
      source,
      company: company.trim(),
      role: businessType,
      volume,
      country: country === "other" ? "Другая" : COUNTRIES[country as CountryCode].name,
      countryCode: country === "other" ? "" : country,
      name: name.trim(),
      email: email.trim(),
      phone: fullPhone(dial, phone),
      message: comment.trim(),
      tags: volume === LOW_VOLUME ? TAG_LOW_VOLUME : "",
      utm,
      fbp,
      fbc,
      locale: lang,
    });
    setStatus(res.ok ? "done" : "error");
  };

  if (status === "done") {
    return (
      <Card ref={doneRef} className="p-8 text-center sm:p-10">
        <CircleCheck aria-hidden className="mx-auto size-12 text-[var(--color-signal-blue)]" strokeWidth={1.5} />
        <h3 className="mt-5 text-[28px] font-semibold leading-[1.4]">{t.doneTitle}</h3>
        <p className="mx-auto mt-3 max-w-[480px] text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
          {t.doneBody}
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-5 sm:p-8">
      <form noValidate onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.company} htmlFor="lf-company" error={errors.company}>
            <Input
              id="lf-company"
              autoComplete="organization"
              value={company}
              invalid={!!errors.company}
              onChange={(e) => {
                setCompany(e.target.value);
                clear("company");
              }}
            />
          </Field>
          <Field label={t.businessType} htmlFor="lf-businessType" error={errors.businessType}>
            <Select
              id="lf-businessType"
              placeholder={t.choose}
              options={businessOptions}
              value={businessType}
              invalid={!!errors.businessType}
              onChange={(e) => {
                setBusinessType(e.target.value);
                clear("businessType");
              }}
            />
          </Field>
          <Field
            label={t.country}
            htmlFor="lf-country"
            error={errors.country}
            className="sm:col-span-2"
          >
            <Select
              id="lf-country"
              placeholder={t.choose}
              options={countryOptions}
              value={country}
              invalid={!!errors.country}
              onChange={(e) => onCountry(e.target.value as "" | CountryCode | "other")}
            />
          </Field>
        </div>

        <div role="group" aria-labelledby="lf-volume-label">
          <div
            id="lf-volume-label"
            className="mb-2 text-[14px] font-medium leading-[1.4] text-[var(--color-ink-navy)]"
          >
            {t.volume}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {VOLUMES.map((v, i) => (
              <OptionCard
                key={v}
                id={i === 0 ? "lf-volume" : undefined}
                selected={volume === v}
                onClick={() => {
                  setVolume(v);
                  clear("volume");
                }}
              >
                {optionLabel(v, lang)}
              </OptionCard>
            ))}
          </div>
          {volume === LOW_VOLUME && (
            <InfoNote className="mt-3">{t.lowVolume}</InfoNote>
          )}
          {errors.volume && (
            <p role="alert" className="mt-1.5 text-[12px] leading-[1.5] text-[var(--color-error)]">
              {errors.volume}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.name} htmlFor="lf-name" error={errors.name}>
            <Input
              id="lf-name"
              autoComplete="name"
              value={name}
              invalid={!!errors.name}
              onChange={(e) => {
                setName(e.target.value);
                clear("name");
              }}
            />
          </Field>
          <Field label={t.email} htmlFor="lf-email" error={errors.email}>
            <Input
              id="lf-email"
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
        </div>

        <Field label={t.phone} htmlFor="lf-phone" error={errors.phone}>
          <PhoneInput
            lang={lang}
            id="lf-phone"
            dial={dial}
            onDialChange={onDial}
            value={phone}
            invalid={!!errors.phone}
            onChange={(v) => {
              setPhone(v);
              clear("phone");
            }}
          />
        </Field>

        <Field label={t.comment} htmlFor="lf-comment" optional={lang}>
          <Textarea
            id="lf-comment"
            rows={3}
            value={comment}
            placeholder={t.commentPlaceholder}
            onChange={(e) => setComment(e.target.value)}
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
