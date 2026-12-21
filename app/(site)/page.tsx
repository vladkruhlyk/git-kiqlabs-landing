import { HomePage, homeMetadata } from "@/components/site/pages/home";

export const metadata = homeMetadata("ru");

export default function Page() {
  return <HomePage lang="ru" />;
}
