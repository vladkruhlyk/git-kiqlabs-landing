import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site/config";

/**
 * robots.txt. Рекламные страницы не закрыты здесь, а помечены noindex: иначе
 * поисковик не увидит метку и может проиндексировать адрес без текста.
 * На чужих хостах (*.vercel.app) proxy.ts отдаёт X-Robots-Tag: noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
