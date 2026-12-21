import { ImageResponse } from "next/og";

/** Иконка сайта: квадрат Ink Navy с «KIQ» — как значок на картинке превью. */
export function brandIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b3558",
          color: "#ffffff",
          borderRadius: Math.round(size * 0.22),
          fontSize: Math.round(size * 0.4),
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        KIQ
      </div>
    ),
    { width: size, height: size },
  );
}
