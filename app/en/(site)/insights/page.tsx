import { InsightsIndexPage, insightsMetadata } from "@/components/site/pages/insights";

export const metadata = insightsMetadata("en");

export default function Page() {
  return <InsightsIndexPage lang="en" />;
}
