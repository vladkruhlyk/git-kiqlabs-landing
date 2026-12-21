import { notFound } from "next/navigation";
import { TopicPage, topicMetadata } from "@/components/site/pages/topic";
import { client, clients } from "@/lib/site/content/clients";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return clients("en").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = client("en", (await params).slug);
  return page ? topicMetadata("en", "clients", page) : {};
}

export default async function Page({ params }: Props) {
  const page = client("en", (await params).slug);
  if (!page) notFound();
  return <TopicPage lang="en" kind="clients" page={page} />;
}
