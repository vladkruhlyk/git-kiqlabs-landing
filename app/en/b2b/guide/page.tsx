import type { Metadata } from "next";
import { GuideLanding, guideTitle } from "@/components/b2b/guide/guide-landing";
import { parseCountry } from "@/lib/b2b/countries";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function countryFrom(searchParams: Props["searchParams"]) {
  const raw = (await searchParams).country;
  return parseCountry(Array.isArray(raw) ? raw[0] : raw);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const country = await countryFrom(searchParams);
  return {
    title: `${guideTitle("en", country)} — KIQ Labs Global guide`,
    description:
      "A free guide for businesses: import documents, lead times and the real landed cost of one SKU from factory to shelf. For pharmacy chains, distributors and marketplace sellers.",
  };
}

// Английская версия /b2b/guide; ?country=kz|uz|… подставляет страну в H1 и обложку.
export default async function B2BGuidePageEn({ searchParams }: Props) {
  return <GuideLanding lang="en" country={await countryFrom(searchParams)} />;
}
