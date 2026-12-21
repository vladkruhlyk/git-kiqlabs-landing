import { TopicIndexPage, topicIndexMetadata } from "@/components/site/pages/topic";

export const metadata = topicIndexMetadata("ru", "clients");

export default function Page() {
  return <TopicIndexPage lang="ru" kind="clients" />;
}
