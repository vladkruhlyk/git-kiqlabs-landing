import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/site/pages/insights";
import { articleSlugs, getArticle } from "@/lib/site/articles";

type Props = { params: Promise<{ slug: string }> };

// Только статьи, у которых есть текст на этом языке.
export const dynamicParams = false;

export function generateStaticParams() {
  return articleSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const a = getArticle((await params).slug, "en");
  return a ? articleMetadata(a) : {};
}

export default async function Page({ params }: Props) {
  const a = getArticle((await params).slug, "en");
  if (!a) notFound();
  return <ArticlePage a={a} />;
}
