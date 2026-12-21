import { Manrope } from "next/font/google";

// Gilroy в проекте нет — замена из DESIGN.md. Один экземпляр шрифта на весь
// сайт: корпоративные страницы и рекламная ветка /b2b используют его же.
export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});
