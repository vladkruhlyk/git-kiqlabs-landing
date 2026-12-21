export type QA = { q: string; a: string };
export type Point = { title: string; body: string };

/** Иконки карточек: имя → компонент lucide в components/site/icons.tsx. */
export type IconName =
  | "boxes"
  | "badge"
  | "compass"
  | "truck"
  | "pill"
  | "cart"
  | "handshake"
  | "tag"
  | "clock"
  | "globe"
  | "shield"
  | "receipt"
  | "layers"
  | "route"
  | "chart"
  | "file";

/**
 * Страница услуги или сегмента клиентов: один шаблон
 * (components/site/pages/topic-page.tsx).
 */
export type TopicPage = {
  slug: string;
  icon: IconName;
  /** Короткое имя для меню, карточек и хлебных крошек. */
  name: string;
  /** Текст карточки на обзорных страницах. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  lead: string;
  /** Пункты-галочки под первым экраном. */
  highlights: string[];
  sections: { title: string; intro?: string; points: (Point & { icon?: IconName })[] }[];
  /** Слаги статей «Полезно прочитать». */
  articles?: string[];
  faq: QA[];
};
