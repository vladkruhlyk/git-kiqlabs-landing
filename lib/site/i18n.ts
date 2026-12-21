import type { Lang } from "./config";
import type { IconName } from "./content/types";

export type NavLink = { label: string; path: string; desc?: string; icon?: IconName };
/** mega — широкая панель меню: «brands» (логотипы) или «markets» (страны с флагами). */
export type NavItem = NavLink & { children?: NavLink[]; mega?: "brands" | "markets" };

const RU = {
  nav: [
    { label: "О компании", path: "/about" },
    {
      label: "Услуги",
      path: "/services",
      children: [
        { label: "Оптовые поставки", path: "/services/wholesale", desc: "29+ брендов напрямую с фабрик", icon: "boxes" },
        { label: "Представительство брендов", path: "/services/brand-representation", desc: "Для производителей из США и ЕС", icon: "badge" },
        { label: "Выход на новый рынок", path: "/services/market-entry", desc: "Для тех, кто начинает импорт", icon: "compass" },
      ],
    },
    {
      label: "Клиентам",
      path: "/clients",
      children: [
        { label: "Дистрибьюторам", path: "/clients/distributors", desc: "Регулярные поставки под ваш регион", icon: "truck" },
        { label: "Аптечным сетям", path: "/clients/pharmacies", desc: "Бренды для аптечной полки", icon: "pill" },
        { label: "Интернет-магазинам и селлерам", path: "/clients/marketplaces", desc: "Kaspi, Uzum, Noon, Amazon", icon: "cart" },
      ],
    },
    { label: "Бренды", path: "/brands", mega: "brands" },
    { label: "Рынки", path: "/markets", mega: "markets" },
    { label: "Статьи", path: "/insights" },
    { label: "Контакты", path: "/contacts" },
  ] as NavItem[],
  cta: "Получить прайс",
  menu: "Меню",
  close: "Закрыть",
  home: "Главная",
  langSwitch: "English",
  langShort: "EN",
  footer: {
    slogan: "Опт без посредников — от фабрики до вашего склада.",
    tagline:
      "Международный B2B-дистрибьютор витаминов, БАДов и спортивного питания из США и Европы. Только опт.",
    company: "Компания",
    services: "Услуги",
    clients: "Клиентам",
    contacts: "Контакты",
    offices: "Офисы: Чикаго, Варшава, Дубай",
    privacy: "Политика конфиденциальности",
    rights: "© 2026 KIQ Labs Global. Только для юридических лиц.",
  },
  readMore: "Подробнее",
  allArticles: "Все статьи",
  minRead: "мин чтения",
  updated: "Обновлено",
  published: "Опубликовано",
  inShort: "Коротко",
  contents: "Содержание",
  sources: "Источники",
  faq: "Частые вопросы",
  related: "Читайте также",
  ctaBand: {
    title: "Получите оптовый прайс за 1 рабочий день",
    body: "Пришлите список SKU или категорий — подготовим цены по вашим позициям и расчёт логистики.",
    button: "Оставить заявку",
  },
  onlyB2B: "Работаем только с юридическими лицами. Розничные заказы не принимаем.",
};

export type SiteUI = typeof RU;

const EN: SiteUI = {
  nav: [
    { label: "About", path: "/about" },
    {
      label: "Services",
      path: "/services",
      children: [
        { label: "Wholesale supply", path: "/services/wholesale", desc: "29+ brands direct from manufacturers", icon: "boxes" },
        { label: "Brand representation", path: "/services/brand-representation", desc: "For US and EU manufacturers", icon: "badge" },
        { label: "Market entry", path: "/services/market-entry", desc: "For companies starting to import", icon: "compass" },
      ],
    },
    {
      label: "Clients",
      path: "/clients",
      children: [
        { label: "Distributors", path: "/clients/distributors", desc: "Regular supply for your region", icon: "truck" },
        { label: "Pharmacy chains", path: "/clients/pharmacies", desc: "Brands for the pharmacy shelf", icon: "pill" },
        { label: "Online stores & sellers", path: "/clients/marketplaces", desc: "Kaspi, Uzum, Noon, Amazon", icon: "cart" },
      ],
    },
    { label: "Brands", path: "/brands", mega: "brands" },
    { label: "Markets", path: "/markets", mega: "markets" },
    { label: "Insights", path: "/insights" },
    { label: "Contacts", path: "/contacts" },
  ],
  cta: "Get price list",
  menu: "Menu",
  close: "Close",
  home: "Home",
  langSwitch: "Русский",
  langShort: "RU",
  footer: {
    slogan: "Wholesale without middlemen — from factory to your warehouse.",
    tagline:
      "International B2B distributor of vitamins, dietary supplements and sports nutrition from the US and Europe. Wholesale only.",
    company: "Company",
    services: "Services",
    clients: "Clients",
    contacts: "Contacts",
    offices: "Offices: Chicago, Warsaw, Dubai",
    privacy: "Privacy policy",
    rights: "© 2026 KIQ Labs Global. For businesses only.",
  },
  readMore: "Learn more",
  allArticles: "All articles",
  minRead: "min read",
  updated: "Updated",
  published: "Published",
  inShort: "Key takeaways",
  contents: "Contents",
  sources: "Sources",
  faq: "FAQ",
  related: "Read next",
  ctaBand: {
    title: "Get a wholesale price list in 1 business day",
    body: "Send us your SKU list or categories — we'll quote your items and calculate logistics.",
    button: "Send a request",
  },
  onlyB2B: "We work with companies only. No retail orders.",
};

export function ui(lang: Lang): SiteUI {
  return lang === "en" ? EN : RU;
}
