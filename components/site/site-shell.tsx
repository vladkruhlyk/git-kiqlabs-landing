import { AttributionCapture } from "@/components/b2b/attribution-capture";
import type { Lang } from "@/lib/site/config";
import { manrope } from "./fonts";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Каркас корпоративных страниц: токены дизайн-системы (.b2b), шапка, подвал. */
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div className={`${manrope.variable} b2b site flex min-h-screen flex-col`}>
      <AttributionCapture />
      <SiteHeader lang={lang} />
      <div className="flex-1">{children}</div>
      <SiteFooter lang={lang} />
    </div>
  );
}
