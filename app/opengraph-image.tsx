import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#594722", background: "linear-gradient(135deg, #faf6ea 0%, #e8dcc0 55%, #84936e 160%)", fontFamily: "serif", position: "relative" }}>
      <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", border: "1px solid #b68e3c", opacity: 0.38 }} />
      <div style={{ fontSize: 24, letterSpacing: 8, textTransform: "uppercase", marginBottom: 26 }}>Walimatulurus</div>
      <div style={{ fontSize: 64, lineHeight: 1.1, textAlign: "center" }}>Nik Abdul Hakim</div>
      <div style={{ fontSize: 30, margin: "12px 0", color: "#b68e3c" }}>&amp;</div>
      <div style={{ fontSize: 64, lineHeight: 1.1, textAlign: "center" }}>Mas Farhana</div>
      <div style={{ marginTop: 34, fontSize: 24, letterSpacing: 4 }}>26 SEPTEMBER 2026 · KUALA LUMPUR</div>
    </div>,
    { ...size },
  );
}
