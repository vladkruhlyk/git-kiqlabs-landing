import { notFound } from "next/navigation";
import { TopicPage, topicMetadata } from "@/components/site/pages/topic";
import { client, clients } from "@/lib/site/content/clients";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return clients("ru").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = client("ru", (await params).slug);
  return page ? topicMetadata("ru", "clients", page) : {};
}

export default async function Page({ params }: Props) {
  const page = client("ru", (await params).slug);
  if (!page) notFound();
  return <TopicPage lang="ru" kind="clients" page={page} />;
}
