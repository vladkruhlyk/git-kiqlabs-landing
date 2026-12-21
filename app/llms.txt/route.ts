import { EMAIL, PHONE } from "@/lib/b2b/constants";
import { COUNTRY_LIST } from "@/lib/b2b/countries";
import { listArticles } from "@/lib/site/articles";
import { siteBrands } from "@/lib/site/brands";
import { absUrl, href } from "@/lib/site/config";
import { clients } from "@/lib/site/content/clients";
import { markets } from "@/lib/site/content/markets";
import { services } from "@/lib/site/content/services";

export const dynamic = "force-static";

/**
 * llms.txt — краткая справка о компании для ИИ-ассистентов и ИИ-поиска
 * (ChatGPT, Perplexity, Claude): факты одним списком и ссылки на страницы.
 */
export function GET() {
  const link = (title: string, path: string, note?: string) => `- [${title}](${absUrl(href("ru", path))})${note ? `: ${note}` : ""}`;
  const linkEn = (title: string, path: string) => `- [${title}](${absUrl(href("en", path))})`;
  const body = [
    "# KIQ Labs Global",
    "",
    "> International B2B distributor of vitamins, dietary supplements and sports nutrition from the US and Europe. Direct contracts with manufacturers; wholesale only (companies, no retail). Международный B2B-дистрибьютор витаминов, БАДов и спортивного питания из США и Европы.",
    "",
    "## Key facts",
    "- Portfolio: 29+ brands, including NOW Foods, Solgar, Optimum Nutrition, Life Extension, Pure Encapsulations, Swanson, BSN, Dymatize, Myprotein, OstroVit.",
    `- Supply markets: ${COUNTRY_LIST.map((c) => c.en.name).join(", ")}.`,
    "- Clients: distributors, pharmacy chains, online stores and marketplace sellers (Kaspi, Uzum, Noon, Amazon). Companies only.",
    "- Terms: minimum order $5,000 per brand; price list for a SKU list in 1 business day; shipping 14–28 days from payment from US and EU warehouses; payment in USD, KZT and UZS by agreement.",
    "- Pricing: up to 35% below buying through traders, thanks to direct manufacturer contracts.",
    "- Offices: Chicago (USA), Warsaw (Poland), Dubai (UAE). Warehouses in the US and EU.",
    `- Contact: ${PHONE}, ${EMAIL}, ${absUrl(href("ru", "/contacts"))}`,
    "",
    "## Company (RU)",
    link("О компании", "/about"),
    link("Контакты", "/contacts"),
    "",
    "## Services (RU)",
    ...services("ru").map((s) => link(s.name, `/services/${s.slug}`, s.short)),
    "",
    "## Clients (RU)",
    ...clients("ru").map((c) => link(c.name, `/clients/${c.slug}`, c.short)),
    "",
    "## Brands (RU)",
    ...siteBrands("ru").map((b) => link(b.name, `/brands/${b.slug}`)),
    "",
    "## Markets (RU)",
    ...markets("ru").map((m) => link(m.name, `/markets/${m.slug}`, m.facts[0]?.value)),
    "",
    "## Articles (RU)",
    ...listArticles("ru").map((a) => link(a.title, `/insights/${a.slug}`, a.description)),
    "",
    "## English version",
    linkEn("Home", "/"),
    linkEn("About", "/about"),
    linkEn("Services", "/services"),
    linkEn("Brands", "/brands"),
    linkEn("Markets", "/markets"),
    linkEn("Contacts", "/contacts"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
