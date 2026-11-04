"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, CircleCheck } from "lucide-react";
import { Button } from "@/components/b2b/ui/button";
import { Badge, Card } from "@/components/b2b/ui/card";
import { BlobbedVisual } from "@/components/b2b/ui/blob";
import { BottleGroup } from "@/components/b2b/ui/bottles";
import { Container, Header } from "@/components/b2b/ui/chrome";
import { LogoStrip } from "@/components/b2b/ui/logo-strip";
import { OptionCard } from "@/components/b2b/ui/option-card";
import {
  Field,
  Input,
  PhoneInput,
  fullPhone,
  isPhoneValid,
  type DialChoice,
} from "@/components/b2b/ui/form-controls";
import {
  FACTS,
  LOW_VOLUME,
  PHONE,
  QUIZ_CATEGORIES,
  QUIZ_RETAIL,
  QUIZ_ROLES,
  TAG_LOW_VOLUME,
  VOLUMES,
  optionLabel,
} from "@/lib/b2b/constants";
import {
  COUNTRIES,
  COUNTRY_LIST,
  GENERAL_DOSSIER,
  OTHER_FLAG,
  countryName,
  detectCountry,
  type B2BCountry,
  type CountryCode,
} from "@/lib/b2b/countries";
import type { B2BLang } from "@/lib/b2b/i18n";
import { RETAIL_PARTNERS } from "@/lib/b2b/partners";
import { dayLabels, utcLabel } from "@/lib/b2b/slots";
import { getAttribution, getMetaCookies } from "@/lib/b2b/attribution";
import { trackCustom } from "@/lib/fbpixel";
import { submitLead } from "@/lib/lead";
import { cn } from "@/lib/utils";
import { BookingWidget, type PickedSlot } from "./booking-widget";
import { ResultPreview } from "./result-preview";

type Screen =
  | "start"
  | "who"
  | "retail"
  | "sell1"
  | "country"
  | "categories"
  | "sell2"
  | "volume"
  | "lowVolume"
  | "final"
  | "done";

type CountryChoice = CountryCode | "other" | "";

const AUTO_ADVANCE_MS = 250;
const Q_TITLE = "text-[38px] font-bold leading-[1.21] text-balance";

/* ─────────── Тексты ─────────── */

function quizText(lang: B2BLang) {
  const f = FACTS[lang];
  const ru = {
    badge: "Только для бизнеса",
    back: "Назад",
    step: (n: number, total: number) => `Шаг ${n} из ${total}`,
    next: "Дальше",
    continue: "Продолжить",
    whoTitle: "Кто вы?",
    whoAria: "Кто вы",
    retailTitle: "Спасибо за интерес!",
    retailBody: "KIQ Labs работает только с компаниями — оптовыми закупщиками от $5 000.",
    retailPartners: "Купить продукцию в рознице можно у наших партнёров:",
    sell1Title: `Работаем напрямую с ${f.brands} фабриками США и ЕС`,
    sell1Stats: [
      { v: f.discount, l: "к закупке через трейдеров" },
      { v: f.shipping, l: "отгрузка" },
      { v: f.countries, l: "поставок" },
    ],
    brandsShort: "Бренды с прямыми контрактами",
    brandsLong: `${f.brands} брендов с прямыми контрактами`,
    countryTitle: "Куда поставка?",
    countryAria: "Страна поставки",
    otherCountry: "Другая",
    categoriesTitle: "Какие категории интересуют?",
    categoriesHint: "Можно выбрать несколько",
    categoriesAria: "Категории",
    dossierTitle: (c?: B2BCountry) =>
      c ? `Для ${c.gen} досье уже готово` : "Досье под ваш рынок подготовим",
    volumeTitle: "Объём закупки в месяц?",
    volumeAria: "Объём закупки",
    lowTitle: "Минимальный заказ — $5 000 на бренд",
    lowBody: "Менеджер поможет подобрать позиции под этот объём.",
    finalTitle: (categories: string[], c?: B2BCountry) => {
      const sel = QUIZ_CATEGORIES.filter((x) => categories.includes(x.label));
      const what = (() => {
        if (sel.length === 0) return "выбранным категориям";
        if (sel.length === 1) return sel[0].dative;
        const s = sel.map((x) => x.short);
        return `${s.slice(0, -1).join(", ")} и ${s[s.length - 1]}`;
      })();
      return `Покажем персональный прайс и маржу по ${what} ${c ? `для ${c.gen}` : "для вашего рынка"}`;
    },
    start: {
      badge: (total: number) => `60 секунд · ${total} вопроса`,
      title: "Узнайте закупочную цену на витамины и спортпит из США и ЕС для вашего бизнеса",
      lead: (booking: boolean, total: number) =>
        booking
          ? `Ответьте на ${total} вопроса и выберите удобное время звонка с менеджером. Только для юридических лиц, минимальный заказ от $5 000`
          : "Только для юридических лиц. Минимальный заказ от $5 000",
      button: "Начать расчёт",
    },
    final: {
      ready: "Расчёт готов",
      subtitle: (booking: boolean): string =>
        booking
          ? "Выберите время 15-минутного звонка с менеджером вашего региона"
          : "15-минутный звонок с менеджером вашего региона",
      errors: {
        slot: "Выберите удобное время звонка",
        company: "Укажите название компании",
        name: "Укажите имя",
        phone: "Проверьте номер телефона",
        email: "Укажите рабочий email",
      },
      company: "Компания",
      name: "Имя",
      email: "Рабочий email",
      phone: "Телефон",
      sendError: `Не удалось отправить заявку. Попробуйте ещё раз или позвоните: ${PHONE}.`,
      sending: "Отправляем…",
      submitBooking: "Забронировать звонок",
      submit: "Получить расчёт",
      note: "Только для юрлиц. Звонок проводит менеджер по вашему региону",
    },
    done: {
      booked: "Звонок забронирован",
      received: "Заявка принята",
      confirm: "Менеджер подтвердит время в течение 2 часов.",
      contact: "Менеджер свяжется в течение 2 часов и согласует удобное время звонка.",
      prepTitle: "Что подготовить к звонку",
      prep: ["Список SKU или категорий", "Текущие закупочные цены", "Планируемый объём"],
    },
  };
  if (lang === "ru") return ru;

  const en: typeof ru = {
    badge: "Business only",
    back: "Back",
    step: (n, total) => `Step ${n} of ${total}`,
    next: "Next",
    continue: "Continue",
    whoTitle: "Who are you?",
    whoAria: "Who are you",
    retailTitle: "Thanks for your interest!",
    retailBody: "KIQ Labs works only with companies buying wholesale from $5,000.",
    retailPartners: "You can buy our products at retail from our partners:",
    sell1Title: `We work directly with ${f.brands} manufacturers in the US and EU`,
    sell1Stats: [
      { v: f.discount, l: "vs. buying through traders" },
      { v: f.shipping, l: "shipping" },
      { v: f.countries, l: "we deliver to" },
    ],
    brandsShort: "Brands under direct contracts",
    brandsLong: `${f.brands} brands under direct contracts`,
    countryTitle: "Where are you shipping to?",
    countryAria: "Destination country",
    otherCountry: "Other",
    categoriesTitle: "Which categories are you interested in?",
    categoriesHint: "You can choose several",
    categoriesAria: "Categories",
    dossierTitle: (c) =>
      c ? `The dossier for ${c.en.ref} is already in place` : "We'll prepare a dossier for your market",
    volumeTitle: "Monthly purchase volume?",
    volumeAria: "Purchase volume",
    lowTitle: "Minimum order — $5,000 per brand",
    lowBody: "A manager will help you choose items for this volume.",
    finalTitle: (categories, c) => {
      const sel = QUIZ_CATEGORIES.filter((x) => categories.includes(x.label));
      const what = (() => {
        if (sel.length === 0) return "your selected categories";
        if (sel.length === 1) return sel[0].en.toLowerCase();
        const s = sel.map((x) => x.enShort);
        return `${s.slice(0, -1).join(", ")} and ${s[s.length - 1]}`;
      })();
      return `We'll show your personal prices and margins on ${what} for ${c ? c.en.ref : "your market"}`;
    },
    start: {
      badge: (total) => `60 seconds · ${total} questions`,
      title: "Find out your wholesale price for US and EU vitamins and sports nutrition",
      lead: (booking, total) =>
        booking
          ? `Answer ${total} questions and pick a convenient time for a call with a manager. Legal entities only, minimum order from $5,000`
          : "Legal entities only. Minimum order from $5,000",
      button: "Start the estimate",
    },
    final: {
      ready: "Your estimate is ready",
      subtitle: (booking) =>
        booking
          ? "Pick a time for a 15-minute call with your regional manager"
          : "A 15-minute call with your regional manager",
      errors: {
        slot: "Choose a convenient call time",
        company: "Enter your company name",
        name: "Enter your name",
        phone: "Check your phone number",
        email: "Enter your work email",
      },
      company: "Company",
      name: "Name",
      email: "Work email",
      phone: "Phone",
      sendError: `We couldn't send your request. Please try again or call us: ${PHONE}.`,
      sending: "Sending…",
      submitBooking: "Book a call",
      submit: "Get my estimate",
      note: "Legal entities only. The call is with your regional manager",
    },
    done: {
      booked: "Your call is booked",
      received: "Request received",
      confirm: "The manager will confirm the time within 2 hours.",
      contact: "A manager will contact you within 2 hours to arrange a convenient call time.",
      prepTitle: "What to prepare for the call",
      prep: ["Your list of SKUs or categories", "Current purchase prices", "Planned volume"],
    },
  };
  return en;
}

type QuizText = ReturnType<typeof quizText>;

/**
 * B2B-квиз. booking — вариант для /b2b/call: в финале клиент сам выбирает
 * день и время звонка, заявка уходит с источником b2b-call.
 */
export function QuizFlow({
  lang,
  presetCountry,
  booking = false,
}: {
  lang: B2BLang;
  presetCountry?: CountryCode;
  booking?: boolean;
}) {
  const t = quizText(lang);
  const [history, setHistory] = useState<Screen[]>(["start"]);
  const screen = history[history.length - 1];

  const [role, setRole] = useState("");
  const [country, setCountry] = useState<CountryChoice>(presetCountry ?? "");
  const [categories, setCategories] = useState<string[]>([]);
  const [volume, setVolume] = useState("");
  const [booked, setBooked] = useState("");

  const fired = useRef({ start: false, retail: false });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (s: Screen) => {
    window.clearTimeout(timer.current);
    setHistory((h) => [...h, s]);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const back = () => {
    window.clearTimeout(timer.current);
    setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  };
  // Одиночный выбор: подсветка ответа, затем переход.
  const later = (s: Screen) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go(s), AUTO_ADVANCE_MS);
  };

  const questions: Screen[] = presetCountry
    ? ["who", "categories", "volume"]
    : ["who", "country", "categories", "volume"];
  const total = questions.length;

  const c = country && country !== "other" ? COUNTRIES[country] : undefined;

  const pickRole = (r: string) => {
    setRole(r);
    if (r === QUIZ_RETAIL) {
      if (!fired.current.retail) {
        fired.current.retail = true;
        trackCustom("RetailExit");
      }
      later("retail");
      return;
    }
    if (!fired.current.start) {
      fired.current.start = true;
      trackCustom("QuizB2BStart");
    }
    later("sell1");
  };

  const pickVolume = (v: string) => {
    setVolume(v);
    later(v === LOW_VOLUME ? "lowVolume" : "final");
  };

  const toggleCategory = (label: string) =>
    setCategories((cs) => (cs.includes(label) ? cs.filter((x) => x !== label) : [...cs, label]));

  /* ─────────── Прогресс ─────────── */
  const progress = (() => {
    const qi = questions.indexOf(screen);
    if (qi >= 0) return { step: qi + 1, fill: (qi + 1) / total };
    if (screen === "sell1") return { fill: 1 / total };
    if (screen === "sell2") return { fill: (questions.indexOf("categories") + 1) / total };
    if (screen === "lowVolume") return { fill: 1 };
    return null;
  })();

  return (
    <>
      <Header right={<Badge size="md">{t.badge}</Badge>} />
      <main className="pb-16 pt-8 lg:pt-14">
        {screen === "start" ? (
          <StartScreen
            t={t}
            lang={lang}
            total={total}
            booking={booking}
            countryName={presetCountry && c ? countryName(c, lang) : undefined}
            onStart={() => go("who")}
          />
        ) : (
          <Container>
            <BlobbedVisual
              desktopOnly
              className={cn("mx-auto w-full", screen === "final" ? "max-w-[880px]" : "max-w-[640px]")}
            >
              <Card className="p-5 sm:p-8">
                {screen !== "done" && (
                  <button
                    type="button"
                    onClick={back}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-ink-navy)] hover:text-[var(--color-signal-blue)]"
                  >
                    <ArrowLeft aria-hidden className="size-4" strokeWidth={2} />
                    {t.back}
                  </button>
                )}

                {progress && (
                  <div className="mt-4">
                    {progress.step && (
                      <div className="text-[12px] font-medium leading-[1.5] text-[var(--color-slate-gray)]">
                        {t.step(progress.step, total)}
                      </div>
                    )}
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--color-pebble)]">
                      <div
                        className="h-full rounded-full bg-[var(--color-signal-blue)] transition-[width] duration-300"
                        style={{ width: `${progress.fill * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <div key={screen} className="b2b-screen-in mt-6">
                  {screen === "who" && (
                    <>
                      <h2 className={Q_TITLE}>{t.whoTitle}</h2>
                      <div role="group" aria-label={t.whoAria} className="mt-6 grid gap-3">
                        {QUIZ_ROLES.map((r) => (
                          <OptionCard
                            key={r}
                            selected={role === r}
                            quiet={r === QUIZ_RETAIL}
                            onClick={() => pickRole(r)}
                          >
                            {optionLabel(r, lang)}
                          </OptionCard>
                        ))}
                      </div>
                    </>
                  )}

                  {screen === "retail" && (
                    <>
                      <h2 className={Q_TITLE}>{t.retailTitle}</h2>
                      <p className="mt-4 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
                        {t.retailBody}
                      </p>
                      {RETAIL_PARTNERS.length > 0 && (
                        <>
                          <p className="mt-4 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
                            {t.retailPartners}
                          </p>
                          <ul className="mt-3 space-y-2">
                            {RETAIL_PARTNERS.map((p) => (
                              <li key={p.url}>
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[16px] font-semibold text-[var(--color-signal-blue)] underline-offset-4 hover:underline"
                                >
                                  {p.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </>
                  )}

                  {screen === "sell1" && (
                    <>
                      <h2 className={Q_TITLE}>{t.sell1Title}</h2>
                      <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                        {t.sell1Stats.map((s) => (
                          <li
                            key={s.l}
                            className="rounded-[16px] border border-[var(--color-hairline)] p-3 sm:p-4"
                          >
                            <div className="text-[18px] font-bold leading-[1.21] sm:text-[24px]">{s.v}</div>
                            <div className="mt-1 text-[12px] leading-[1.5] text-[var(--color-slate-gray)] sm:text-[14px] sm:leading-[1.4]">
                              {s.l}
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <LogoStrip caption={t.brandsShort} />
                      </div>
                      <Button size="lg" full className="mt-8" onClick={() => go(presetCountry ? "categories" : "country")}>
                        {t.next}
                      </Button>
                    </>
                  )}

                  {screen === "country" && (
                    <>
                      <h2 className={Q_TITLE}>{t.countryTitle}</h2>
                      <div role="group" aria-label={t.countryAria} className="mt-6 grid grid-cols-2 gap-3">
                        {COUNTRY_LIST.map((x) => (
                          <OptionCard
                            key={x.code}
                            selected={country === x.code}
                            onClick={() => {
                              setCountry(x.code);
                              later("categories");
                            }}
                          >
                            <span aria-hidden>{x.flag}</span> {countryName(x, lang)}
                          </OptionCard>
                        ))}
                        <OptionCard
                          selected={country === "other"}
                          onClick={() => {
                            setCountry("other");
                            later("categories");
                          }}
                        >
                          <span aria-hidden>{OTHER_FLAG}</span> {t.otherCountry}
                        </OptionCard>
                      </div>
                    </>
                  )}

                  {screen === "categories" && (
                    <>
                      <h2 className={Q_TITLE}>{t.categoriesTitle}</h2>
                      <p className="mt-2 text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
                        {t.categoriesHint}
                      </p>
                      <div role="group" aria-label={t.categoriesAria} className="mt-6 grid gap-3">
                        {QUIZ_CATEGORIES.map((x) => (
                          <OptionCard
                            key={x.label}
                            multi
                            selected={categories.includes(x.label)}
                            onClick={() => toggleCategory(x.label)}
                          >
                            {lang === "en" ? x.en : x.label}
                          </OptionCard>
                        ))}
                      </div>
                      <Button
                        size="lg"
                        full
                        className="mt-8"
                        disabled={categories.length === 0}
                        onClick={() => go("sell2")}
                      >
                        {t.next}
                      </Button>
                    </>
                  )}

                  {screen === "sell2" && (
                    <>
                      <h2 className={Q_TITLE}>{t.dossierTitle(c)}</h2>
                      <ul className="mt-6 space-y-3">
                        {((lang === "en" ? c?.en.dossier : c?.dossier) ?? GENERAL_DOSSIER[lang]).map((d) => (
                          <li key={d} className="flex items-start gap-3 text-[18px] font-medium leading-[1.4]">
                            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[var(--color-signal-blue)]">
                              <Check aria-hidden className="size-3.5" strokeWidth={3} />
                            </span>
                            {d}
                          </li>
                        ))}
                      </ul>
                      <Button size="lg" full className="mt-8" onClick={() => go("volume")}>
                        {t.next}
                      </Button>
                    </>
                  )}

                  {screen === "volume" && (
                    <>
                      <h2 className={Q_TITLE}>{t.volumeTitle}</h2>
                      <div role="group" aria-label={t.volumeAria} className="mt-6 grid gap-3">
                        {VOLUMES.map((v) => (
                          <OptionCard key={v} selected={volume === v} onClick={() => pickVolume(v)}>
                            {optionLabel(v, lang)}
                          </OptionCard>
                        ))}
                      </div>
                    </>
                  )}

                  {screen === "lowVolume" && (
                    <>
                      <h2 className={Q_TITLE}>{t.lowTitle}</h2>
                      <p className="mt-4 text-[18px] leading-[1.5] text-[var(--color-slate-gray)]">
                        {t.lowBody}
                      </p>
                      <Button size="lg" full className="mt-8" onClick={() => go("final")}>
                        {t.continue}
                      </Button>
                    </>
                  )}

                  {screen === "final" && (
                    <FinalStep
                      t={t}
                      lang={lang}
                      booking={booking}
                      role={role}
                      country={country}
                      categories={categories}
                      volume={volume}
                      title={t.finalTitle(categories, c)}
                      onDone={(slotText) => {
                        setBooked(slotText);
                        // После отправки «Назад» не нужен: история начинается с подтверждения.
                        setHistory(["done"]);
                        window.scrollTo({ top: 0, behavior: "instant" });
                      }}
                    />
                  )}

                  {screen === "done" && <DoneScreen t={t} slotText={booked} />}
                </div>
              </Card>
            </BlobbedVisual>
          </Container>
        )}
      </main>
    </>
  );
}

/* ─────────── Старт ─────────── */

function StartScreen({
  t,
  lang,
  total,
  booking,
  countryName,
  onStart,
}: {
  t: QuizText;
  lang: B2BLang;
  total: number;
  booking: boolean;
  countryName?: string;
  onStart: () => void;
}) {
  return (
    <>
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Badge size="md">{t.start.badge(total)}</Badge>
          <h1 className="b2b-display mt-5 text-balance">{t.start.title}</h1>
          <p className="b2b-lead mt-5 max-w-[560px]">{t.start.lead(booking, total)}</p>
          <Button size="lg" className="mt-8 w-full sm:w-auto" onClick={onStart}>
            {t.start.button}
          </Button>
        </div>
        <div className="relative pb-12 lg:pb-14">
          <ResultPreview lang={lang} countryName={countryName} />
          <BottleGroup
            eager
            ids={["now-magnesium-citrate", "solgar-vitamin-d3", "vitamin-d3"]}
            className="absolute -bottom-2 right-0 w-[54%] sm:w-[46%] lg:-right-8 lg:w-[54%]"
          />
        </div>
      </Container>
      <Container className="mt-14 lg:mt-20">
        <LogoStrip caption={t.brandsLong} />
      </Container>
    </>
  );
}

/* ─────────── Финал: контакты (и бронь звонка на /b2b/call) ─────────── */

type FinalErrors = Partial<Record<"slot" | "company" | "name" | "email" | "phone", string>>;
const FINAL_ORDER = ["slot", "company", "name", "email", "phone"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** «ср, 15 окт. · 11:30 (время Казахстана, UTC+5) · 06:30 UTC» — менеджер сверит со своим временем. */
function formatSlot(picked: PickedSlot, lang: B2BLang, c: B2BCountry | undefined, tz: string): string {
  const { weekday, label } = dayLabels(picked.day.key, lang);
  const zone =
    lang === "en"
      ? c ? `${c.en.name} time` : "your local time"
      : c ? `время ${c.gen}` : "время клиента";
  return `${weekday}, ${label} · ${picked.slot.time} (${zone}, ${utcLabel(tz)}) · ${picked.slot.utc}`;
}

function FinalStep({
  t,
  lang,
  booking,
  role,
  country,
  categories,
  volume,
  title,
  onDone,
}: {
  t: QuizText;
  lang: B2BLang;
  role: string;
  country: CountryChoice;
  categories: string[];
  volume: string;
  title: string;
  booking: boolean;
  onDone: (slotText: string) => void;
}) {
  const c = country && country !== "other" ? COUNTRIES[country] : undefined;
  // Слоты — по времени страны поставки, иначе по поясу браузера.
  const tz = c?.tz ?? Intl.DateTimeFormat().resolvedOptions().timeZone;

  const [picked, setPicked] = useState<PickedSlot | null>(null);
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  // Код телефона: страна из ответа квиза, иначе — по часовому поясу браузера.
  const [dial, setDial] = useState<DialChoice>(c?.code ?? detectCountry() ?? "other");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FinalErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  const clear = (k: keyof FinalErrors) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  // В заявку слот уходит по-русски (как и остальные ответы), клиенту показываем на его языке.
  const slotText = picked ? formatSlot(picked, "ru", c, tz) : "";
  const slotShown = picked ? formatSlot(picked, lang, c, tz) : "";

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e: FinalErrors = {};
    if (booking && !picked) e.slot = t.final.errors.slot;
    if (!company.trim()) e.company = t.final.errors.company;
    if (name.trim().length < 2) e.name = t.final.errors.name;
    if (!isPhoneValid(dial, phone)) e.phone = t.final.errors.phone;
    if (!EMAIL_RE.test(email.trim())) e.email = t.final.errors.email;
    setErrors(e);
    const first = FINAL_ORDER.find((k) => e[k]);
    if (first) {
      const el = document.getElementById(`qf-${first}`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setStatus("sending");
    const utm = Object.fromEntries(
      Object.entries(getAttribution()).filter(([, v]) => v),
    ) as Record<string, string>;
    const { fbp, fbc } = getMetaCookies();
    const res = await submitLead({
      source: booking ? "b2b-call" : "b2b-quiz",
      role,
      categories: categories.join(", "),
      volume,
      country: c?.name ?? (country === "other" ? "Другая" : ""),
      countryCode: c?.code ?? "",
      tags: volume === LOW_VOLUME ? TAG_LOW_VOLUME : "",
      slot: slotText,
      company: company.trim(),
      name: name.trim(),
      phone: fullPhone(dial, phone),
      email: email.trim(),
      utm,
      fbp,
      fbc,
      locale: lang,
    });
    if (res.ok) onDone(slotShown);
    else setStatus("error");
  };

  return (
    <form noValidate onSubmit={onSubmit}>
      <Badge size="md">{t.final.ready}</Badge>
      <h2 className="mt-4 text-[28px] font-bold leading-[1.21] text-balance sm:text-[38px]">{title}</h2>
      <p className="mt-3 text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
        {t.final.subtitle(booking)}
      </p>

      {booking && (
        <div id="qf-slot" tabIndex={-1} className="mt-6 outline-none">
          <BookingWidget
            lang={lang}
            tz={tz}
            regionLabel={c ? countryName(c, lang) : undefined}
            value={picked}
            invalid={!!errors.slot}
            onChange={(v) => {
              setPicked(v);
              clear("slot");
            }}
          />
          {errors.slot && (
            <p role="alert" className="mt-1.5 text-[12px] leading-[1.5] text-[var(--color-error)]">
              {errors.slot}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={t.final.company} htmlFor="qf-company" error={errors.company}>
          <Input
            id="qf-company"
            autoComplete="organization"
            value={company}
            invalid={!!errors.company}
            onChange={(e) => {
              setCompany(e.target.value);
              clear("company");
            }}
          />
        </Field>
        <Field label={t.final.name} htmlFor="qf-name" error={errors.name}>
          <Input
            id="qf-name"
            autoComplete="name"
            value={name}
            invalid={!!errors.name}
            onChange={(e) => {
              setName(e.target.value);
              clear("name");
            }}
          />
        </Field>
        <Field label={t.final.email} htmlFor="qf-email" error={errors.email}>
          <Input
            id="qf-email"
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
        <Field label={t.final.phone} htmlFor="qf-phone" error={errors.phone}>
          <PhoneInput
            lang={lang}
            id="qf-phone"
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
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 text-[14px] leading-[1.5] text-[var(--color-error)]">
          {t.final.sendError}
        </p>
      )}

      <Button type="submit" size="lg" full className="mt-6" disabled={status === "sending"}>
        {status === "sending" ? t.final.sending : booking ? t.final.submitBooking : t.final.submit}
      </Button>
      <p className="mt-3 text-center text-[14px] leading-[1.4] text-[var(--color-slate-gray)]">
        {t.final.note}
      </p>
    </form>
  );
}

/* ─────────── Подтверждение ─────────── */

function DoneScreen({ t, slotText }: { t: QuizText; slotText: string }) {
  return (
    <div className="text-center">
      <CircleCheck aria-hidden className="mx-auto size-12 text-[var(--color-signal-blue)]" strokeWidth={1.5} />
      <h2 className="mt-5 text-[38px] font-bold leading-[1.21] text-balance">
        {slotText ? t.done.booked : t.done.received}
      </h2>
      {slotText ? (
        <>
          <p className="mt-3 text-[18px] font-semibold leading-[1.4]">
            {slotText.split(" · ").slice(0, 2).join(" · ")}
          </p>
          <p className="mx-auto mt-2 max-w-[460px] text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
            {t.done.confirm}
          </p>
        </>
      ) : (
        <p className="mx-auto mt-3 max-w-[460px] text-[16px] leading-[1.5] text-[var(--color-slate-gray)]">
          {t.done.contact}
        </p>
      )}
      <div className="mt-8 rounded-[16px] bg-[var(--color-pebble)] p-5 text-left sm:p-6">
        <div className="text-[18px] font-semibold leading-[1.4]">{t.done.prepTitle}</div>
        <ul className="mt-3 space-y-2.5">
          {t.done.prep.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[16px] leading-[1.4]">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-badge-fill)] text-[var(--color-signal-blue)]">
                <Check aria-hidden className="size-3.5" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
