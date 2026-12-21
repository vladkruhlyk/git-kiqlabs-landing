import { MarketsIndexPage, marketsMetadata } from "@/components/site/pages/markets";

export const metadata = marketsMetadata("ru");

export default function Page() {
  return <MarketsIndexPage lang="ru" />;
}
