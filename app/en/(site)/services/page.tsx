import { TopicIndexPage, topicIndexMetadata } from "@/components/site/pages/topic";

export const metadata = topicIndexMetadata("en", "services");

export default function Page() {
  return <TopicIndexPage lang="en" kind="services" />;
}
