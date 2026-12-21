import { TopicIndexPage, topicIndexMetadata } from "@/components/site/pages/topic";

export const metadata = topicIndexMetadata("en", "clients");

export default function Page() {
  return <TopicIndexPage lang="en" kind="clients" />;
}
