import { MarketsIndexPage, marketsMetadata } from "@/components/site/pages/markets";

export const metadata = marketsMetadata("en");

export default function Page() {
  return <MarketsIndexPage lang="en" />;
}
