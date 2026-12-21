"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const OLD_DESIGN = /^\/((en\/)?quiz|kz|uz|tj|kg|az|ge|am|mn|ae)(\/|$)/;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  // Плавный скролл — только на страницах старого дизайна (квиз, гео-лендинги).
  // Корпоративный сайт и /b2b на нативном скролле: легче для PageSpeed, якоря
  // к форме и sticky-бар работают без перехвата прокрутки.
  const disabled = !OLD_DESIGN.test(usePathname() ?? "/");

  useEffect(() => {
    if (disabled) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [disabled]);

  return <>{children}</>;
}
