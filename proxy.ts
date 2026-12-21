import { NextResponse, type NextRequest } from "next/server";
import { CANONICAL_HOST } from "@/lib/site/config";

/**
 * Индексируется только канонический домен (kiqlabs.global). На остальных
 * хостах — kiqlabs-landing.vercel.app, превью-деплои, localhost — страницы
 * отдаются с X-Robots-Tag: noindex, чтобы в поиске не было дублей. Рекламные
 * ссылки на vercel.app при этом продолжают работать.
 */
export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  const host = (request.headers.get("host") ?? "").toLowerCase();
  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  // Страницы и служебные файлы SEO; статика Next.js и API — без прокси.
  matcher: ["/((?!_next/|api/|media/|guides/|favicon).*)"],
};
