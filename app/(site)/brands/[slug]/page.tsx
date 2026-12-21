import { notFound } from "next/navigation";
import { BrandPage, brandMetadata } from "@/components/site/pages/brands";
import { BRAND_SLUGS, siteBrand } from "@/lib/site/brands";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const b = siteBrand("ru", (await params).slug);
  return b ? brandMetadata("ru", b) : {};
}

export default async function Page({ params }: Props) {
  const b = siteBrand("ru", (await params).slug);
  if (!b) notFound();
  return <BrandPage lang="ru" b={b} />;
}
