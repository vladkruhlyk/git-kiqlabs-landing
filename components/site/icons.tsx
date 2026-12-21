import {
  BadgeCheck,
  Boxes,
  ChartNoAxesCombined,
  Clock,
  Compass,
  FileText,
  Globe,
  Handshake,
  Layers,
  Pill,
  Receipt,
  Route,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/site/content/types";
import { cn } from "@/lib/utils";

const ICONS: Record<IconName, LucideIcon> = {
  boxes: Boxes,
  badge: BadgeCheck,
  compass: Compass,
  truck: Truck,
  pill: Pill,
  cart: ShoppingCart,
  handshake: Handshake,
  tag: Tag,
  clock: Clock,
  globe: Globe,
  shield: ShieldCheck,
  receipt: Receipt,
  layers: Layers,
  route: Route,
  chart: ChartNoAxesCombined,
  file: FileText,
};

/** Иконка в плитке Pebble — как в карточках «Для кого работаем» на /b2b. */
export function IconTile({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-[12px] bg-[var(--color-pebble)] text-[var(--color-signal-blue)]",
        className,
      )}
    >
      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
    </span>
  );
}
