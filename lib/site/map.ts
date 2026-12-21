/**
 * Карта рынков: контуры стран считаются на сервере (d3-geo + world-atlas),
 * в браузер уходят только готовые SVG-пути стран в кадре.
 */
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import worldTopo from "world-atlas/countries-110m.json";
import type { CountryCode } from "@/lib/b2b/countries";
import { MAP_H, MAP_W, type MapPin, type MapShape } from "./map-types";


/** Название в world-atlas → код страны и центр подписи (lng, lat). */
const ACTIVE: Record<string, { code: CountryCode; center: [number, number] }> = {
  Kazakhstan: { code: "kz", center: [68, 48] },
  Uzbekistan: { code: "uz", center: [64, 41.5] },
  Tajikistan: { code: "tj", center: [71, 39] },
  Kyrgyzstan: { code: "kg", center: [74.5, 41.5] },
  Azerbaijan: { code: "az", center: [47.5, 40.3] },
  Georgia: { code: "ge", center: [43.3, 42] },
  Armenia: { code: "am", center: [45, 40] },
  Mongolia: { code: "mn", center: [103, 47] },
  "United Arab Emirates": { code: "ae", center: [54, 24] },
};


let cache: { shapes: MapShape[]; pins: MapPin[] } | undefined;

export function marketMap() {
  if (cache) return cache;
  // Центр между Каспием и Монголией, чтобы в кадр вошли все 9 стран.
  const projection = geoMercator().center([73, 37]).scale(400).translate([MAP_W / 2, MAP_H / 2]);
  const path = geoPath(projection);
  const topo = worldTopo as unknown as { objects: { countries: unknown } };
  const geo = feature(
    topo as unknown as Parameters<typeof feature>[0],
    topo.objects.countries as Parameters<typeof feature>[1],
  ) as unknown as FeatureCollection<Geometry, { name: string }>;

  const shapes: MapShape[] = [];
  for (const f of geo.features) {
    const [[x0, y0], [x1, y1]] = path.bounds(f);
    // Только страны, которые попадают в кадр.
    if (x1 < 0 || y1 < 0 || x0 > MAP_W || y0 > MAP_H) continue;
    const d = path(f);
    if (!d) continue;
    shapes.push({ d: d.replace(/(\d+\.\d)\d+/g, "$1"), code: ACTIVE[f.properties.name]?.code });
  }
  const pins = Object.values(ACTIVE).map(({ code, center }) => {
    const [x, y] = projection(center) ?? [0, 0];
    return { code, x: Math.round(x), y: Math.round(y) };
  });
  cache = { shapes, pins };
  return cache;
}
