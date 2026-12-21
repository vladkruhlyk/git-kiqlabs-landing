import { TopicIndexPage, topicIndexMetadata } from "@/components/site/pages/topic";

export const metadata = topicIndexMetadata("ru", "services");

export default function Page() {
  return <TopicIndexPage lang="ru" kind="services" />;
}
