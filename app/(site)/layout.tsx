import type { Metadata } from "next";
import "@/app/b2b/b2b.css";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: { template: "%s — KIQ Labs Global", default: "KIQ Labs Global" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="ru">{children}</SiteShell>;
}
