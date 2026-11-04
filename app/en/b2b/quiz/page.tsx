import type { Metadata } from "next";
import { QuizFlow } from "@/components/b2b/quiz/quiz-flow";
import { parseCountry } from "@/lib/b2b/countries";

export const metadata: Metadata = {
  title: "Wholesale Price Estimate for US & EU Vitamins — KIQ Labs Global B2B",
  description:
    "Answer 4 questions and get a personal purchase estimate for US and EU vitamins and sports nutrition. Legal entities only, minimum order from $5,000.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// Английская версия /b2b/quiz; ?country=kz|uz|… — как в русской.
export default async function B2BQuizPageEn({ searchParams }: Props) {
  const raw = (await searchParams).country;
  const country = parseCountry(Array.isArray(raw) ? raw[0] : raw);
  return <QuizFlow lang="en" presetCountry={country?.code} />;
}
