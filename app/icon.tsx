import { brandIcon } from "@/components/site/brand-icon";

// Google показывает иконку сайта в выдаче; нужен квадрат от 48 px.
export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return brandIcon(192);
}
