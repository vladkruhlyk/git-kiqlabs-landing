/**
 * Перенаправления со старого сайта kiqlabs.global (Weblium): после переезда
 * домена старые адреса из выдачи и закладок ведут на новые страницы, а
 * поисковики переносят на них вес (301). Старый сайт был на английском в корне
 * и на русском под /ru.
 */

// Старый слаг бренда → новый, если отличается.
const RENAMED_BRANDS = { now: "now-foods", pure: "pure-encapsulations" };
// Бренды, у которых новая страница с тем же слагом.
const SAME_BRANDS = ["optimum-nutrition", "bsn", "solgar", "swanson", "dymatize", "ostrovit", "myprotein", "life-extension"];
// Бренды старого сайта без отдельной страницы на новом — ведём в каталог.
const OTHER_BRANDS = [
  "ultimate-nutrition", "evl", "bpi", "san", "scivation", "nutrex", "mutant", "inner-arnour",
  "twinlab", "elicore", "nutrend", "weider", "dorian-yates", "source-naturals", "duglas",
  "metagenics", "double-wood", "apollon", "per4m", "kiqlabs", "kiqlabs-old",
];

const permanent = (source, destination) => ({ source, destination, permanent: true });

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      permanent("/ru", "/"),
      permanent("/about-us", "/en/about"),
      permanent("/ru/about-us", "/about"),
      permanent("/contact_us", "/en/contacts"),
      permanent("/ru/contacts", "/contacts"),
      permanent("/blog", "/insights"),
      permanent("/private-label", "/en/services"),
      permanent("/white-label", "/en/services"),
      permanent("/ru/private-label", "/services"),
      permanent("/ru/white-label", "/services"),
      permanent("/ru/brands", "/brands"),
      ...Object.entries(RENAMED_BRANDS).flatMap(([from, to]) => [
        permanent(`/brands/${from}`, `/en/brands/${to}`),
        permanent(`/ru/brands/${from}`, `/brands/${to}`),
      ]),
      ...SAME_BRANDS.map((slug) => permanent(`/ru/brands/${slug}`, `/brands/${slug}`)),
      ...OTHER_BRANDS.flatMap((slug) => [
        permanent(`/brands/${slug}`, "/en/brands"),
        permanent(`/ru/brands/${slug}`, "/brands"),
      ]),
    ];
  },
};

export default nextConfig;
