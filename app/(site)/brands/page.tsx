import { BrandsIndexPage, brandsMetadata } from "@/components/site/pages/brands";

export const metadata = brandsMetadata("ru");

export default function Page() {
  return <BrandsIndexPage lang="ru" />;
}
