"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CountryCode } from "@/lib/b2b/countries";
import { MAP_H, MAP_W, type MapPin, type MapShape } from "@/lib/site/map-types";
import { cn } from "@/lib/utils";

export type MapMarket = { code: CountryCode; name: string; flag: string; note: string; href: string };

/**
 * Карта рынков: активные страны подсвечены, при наведении на страну или на
 * строку списка — выделение и подсказка. Список ведёт на страницы рынков.
 */
export function MarketsMap({ shapes, pins, markets, legend }: { shapes: MapShape[]; pins: MapPin[]; markets: MapMarket[]; legend: string }) {
  const [hovered, setHovered] = useState<CountryCode | null>(null);
  const byCode = Object.fromEntries(markets.map((m) => [m.code, m])) as Record<CountryCode, MapMarket>;
  const current = hovered ? byCode[hovered] : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-10">
      <div className="relative flex items-center overflow-hidden rounded-[24px] border border-[var(--color-hairline)] bg-[#f8f9fb] b2b-shadow-card">
        {/* meet: страны по краям не обрезаются, свободное место — фоном карты */}
        <svg
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full lg:h-full"
          role="img"
          aria-label={legend}
        >
          <defs>
            <radialGradient id="kiq-map-glow">
              <stop offset="0%" stopColor="#006bff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#006bff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={MAP_W} height={MAP_H} fill="#f8f9fb" />
          {shapes.map((s, i) => {
            const active = !!s.code;
            const on = active && hovered === s.code;
            return (
              <path
                key={i}
                d={s.d}
                fill={active ? (on ? "#006bff" : "rgba(0,107,255,0.16)") : "#ffffff"}
                stroke={active ? "#006bff" : "#d4e0ed"}
                strokeWidth={active ? (on ? 1.8 : 1.2) : 0.6}
                strokeLinejoin="round"
                className={cn("transition-[fill,stroke-width] duration-200", active && "cursor-pointer")}
                onMouseEnter={active ? () => setHovered(s.code!) : undefined}
                onMouseLeave={active ? () => setHovered(null) : undefined}
              />
            );
          })}
          {pins.map((p) => {
            const on = hovered === p.code;
            const label = p.code.toUpperCase();
            return (
              <g key={p.code} pointerEvents="none">
                <circle cx={p.x} cy={p.y} r={on ? 40 : 28} fill="url(#kiq-map-glow)" className="transition-all duration-200" />
                <circle cx={p.x} cy={p.y} r="4" fill="#006bff" stroke="#ffffff" strokeWidth="1.5" />
                <g transform={`translate(${p.x + 9}, ${p.y - 9})`}>
                  <rect x="0" y="-8" width="26" height="16" rx="8" fill="#0b3558" />
                  <text x="13" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff" letterSpacing="0.06em">
                    {label}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {current && (
          <div className="pointer-events-none absolute right-4 top-4 min-w-[200px] rounded-[14px] bg-[var(--color-ink-navy)] px-4 py-3 text-[var(--color-paper)] b2b-shadow-product">
            <div className="text-[17px] font-semibold">
              <span aria-hidden>{current.flag}</span> {current.name}
            </div>
            <div className="mt-0.5 text-[13px] text-[var(--color-mist-gray)]">{current.note}</div>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-[var(--color-paper)]/90 px-3 py-1.5 text-[12px] font-semibold text-[var(--color-slate-gray)]">
          <span className="size-2 rounded-full bg-[var(--color-signal-blue)]" />
          {legend}
        </div>
      </div>

      <ul className="divide-y divide-[var(--color-hairline)] self-center border-y border-[var(--color-hairline)]">
        {markets.map((m) => (
          <li key={m.code}>
            <Link
              href={m.href}
              onMouseEnter={() => setHovered(m.code)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(m.code)}
              onBlur={() => setHovered(null)}
              className={cn(
                "group -mx-3 flex items-center gap-3 rounded-[10px] px-3 py-3 transition-colors",
                hovered === m.code && "bg-[var(--color-pebble)]",
              )}
            >
              <span aria-hidden className="text-[22px] leading-none">
                {m.flag}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-semibold leading-[1.3]">{m.name}</span>
                <span className="block truncate text-[12px] text-[var(--color-slate-gray)]">{m.note}</span>
              </span>
              <ArrowRight aria-hidden className="size-4 shrink-0 text-[var(--color-signal-blue)] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
