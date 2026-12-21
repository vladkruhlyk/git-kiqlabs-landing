import { BrandsIndexPage, brandsMetadata } from "@/components/site/pages/brands";

export const metadata = brandsMetadata("en");

export default function Page() {
  return <BrandsIndexPage lang="en" />;
}
