import type { Metadata } from "next";
import { B2BLanding } from "@/components/b2b/landing/b2b-landing";

export const metadata: Metadata = {
  title: "Wholesale Vitamins from the US & EU — KIQ Labs Global B2B",
  description:
    "Wholesale vitamins, supplements and sports nutrition from the US and EU for businesses: direct contracts with manufacturers, minimum order from $5,000, shipping in 14–28 days to 9 countries.",
};

export default function B2BPageEn() {
  return <B2BLanding lang="en" />;
}
