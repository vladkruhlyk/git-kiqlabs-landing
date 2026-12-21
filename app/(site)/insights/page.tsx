import { InsightsIndexPage, insightsMetadata } from "@/components/site/pages/insights";

export const metadata = insightsMetadata("ru");

export default function Page() {
  return <InsightsIndexPage lang="ru" />;
}
