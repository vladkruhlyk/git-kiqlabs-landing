import { ogImage } from "@/components/site/og-image";

// Картинка превью по постоянному адресу /og: на неё ссылаются метаданные всех
// корпоративных страниц (у файла opengraph-image адрес с хешем).
export const dynamic = "force-static";

export function GET() {
  return ogImage();
}
