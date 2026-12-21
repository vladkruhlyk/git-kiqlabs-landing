import type { MetadataRoute } from "next";
import { absUrl, href } from "@/lib/site/config";
import { siteRoutes } from "@/lib/site/routes";

/** sitemap.xml: каждая страница на каждом языке, со ссылками на другие языки (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes().flatMap((r) =>
    r.langs.map((lang) => ({
      url: absUrl(href(lang, r.path)),
      lastModified: r.updated,
      changeFrequency: r.path.startsWith("/insights/") ? ("monthly" as const) : ("weekly" as const),
      priority: r.priority,
      ...(r.langs.length > 1
        ? { alternates: { languages: Object.fromEntries(r.langs.map((l) => [l, absUrl(href(l, r.path))])) } }
        : {}),
    })),
  );
}
