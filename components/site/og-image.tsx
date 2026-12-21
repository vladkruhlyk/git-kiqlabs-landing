import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Картинка превью для соцсетей и мессенджеров (1200×630): холст Cloud, пятна
 * Coral Magenta и Sky Cyan, текст Ink Navy — как на сайте. Текст латиницей:
 * встроенный шрифт next/og не содержит кириллицы.
 */
export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f8f9fb",
          color: "#0b3558",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -140, width: 560, height: 560, borderRadius: 9999, background: "radial-gradient(circle, rgba(229,92,255,0.45), rgba(229,92,255,0) 70%)" }} />
        <div style={{ position: "absolute", right: 140, bottom: -220, width: 620, height: 620, borderRadius: 9999, background: "radial-gradient(circle, rgba(0,153,255,0.40), rgba(0,153,255,0) 70%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#0b3558", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700 }}>
            KIQ
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>KIQ Labs Global</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 860 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            Vitamins, supplements and sports nutrition from the US and Europe
          </div>
          <div style={{ fontSize: 30, color: "#476788" }}>Wholesale for distributors, pharmacy chains and online stores</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", background: "#006bff", color: "#fff", fontSize: 26, fontWeight: 600, padding: "12px 24px", borderRadius: 10 }}>
            29+ brands · B2B only
          </div>
          <div style={{ fontSize: 26, color: "#476788" }}>kiqlabs.global</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
