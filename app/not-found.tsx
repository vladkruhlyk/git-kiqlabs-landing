import Link from "next/link";
import "@/app/b2b/b2b.css";
import { buttonClass } from "@/components/b2b/ui/button";
import { Container } from "@/components/b2b/ui/chrome";
import { SiteShell } from "@/components/site/site-shell";

/** 404 в дизайне сайта: на русском и английском сразу — язык адреса здесь неизвестен. */
export default function NotFound() {
  return (
    <SiteShell lang="ru">
      <main>
        <Container className="py-24 text-center lg:py-32">
          <p className="text-[80px] font-bold leading-none text-[var(--color-signal-blue)]">404</p>
          <h1 className="b2b-h2 mt-6">Страница не найдена</h1>
          <p className="b2b-lead mx-auto mt-4 max-w-[520px]">
            Возможно, адрес изменился. Начните с главной или посмотрите статьи для закупщиков.
          </p>
          <p className="mt-2 text-[15px] text-[var(--color-slate-gray)]">Page not found.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={buttonClass({ size: "lg" })}>
              На главную
            </Link>
            <Link href="/insights" className={buttonClass({ variant: "outline", size: "lg" })}>
              Статьи
            </Link>
          </div>
        </Container>
      </main>
    </SiteShell>
  );
}
