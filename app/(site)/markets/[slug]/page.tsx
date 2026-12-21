import { notFound } from "next/navigation";
import { MarketPage, marketMetadata } from "@/components/site/pages/markets";
import { MARKET_SLUGS, market } from "@/lib/site/content/markets";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MARKET_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const m = market("ru", (await params).slug);
  return m ? marketMetadata("ru", m) : {};
}

export default async function Page({ params }: Props) {
  const m = market("ru", (await params).slug);
  if (!m) notFound();
  return <MarketPage lang="ru" m={m} />;
}
