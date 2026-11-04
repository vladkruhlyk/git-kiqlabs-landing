import type { Metadata } from "next";
import { QuizFlow } from "@/components/b2b/quiz/quiz-flow";
import { parseCountry } from "@/lib/b2b/countries";

export const metadata: Metadata = {
  title: "Purchase Estimate & Call with a Manager — KIQ Labs Global B2B",
  description:
    "4 questions about your business and a convenient call time — a manager will prepare a purchase estimate for US and EU vitamins and sports nutrition. Legal entities only, minimum order from $5,000.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// Английская версия /b2b/call: квиз с бронью звонка в финале.
export default async function B2BCallPageEn({ searchParams }: Props) {
  const raw = (await searchParams).country;
  const country = parseCountry(Array.isArray(raw) ? raw[0] : raw);
  return <QuizFlow lang="en" presetCountry={country?.code} booking />;
}
