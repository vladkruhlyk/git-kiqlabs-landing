import { notFound } from "next/navigation";
import { TopicPage, topicMetadata } from "@/components/site/pages/topic";
import { service, services } from "@/lib/site/content/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services("ru").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = service("ru", (await params).slug);
  return page ? topicMetadata("ru", "services", page) : {};
}

export default async function Page({ params }: Props) {
  const page = service("ru", (await params).slug);
  if (!page) notFound();
  return <TopicPage lang="ru" kind="services" page={page} />;
}
