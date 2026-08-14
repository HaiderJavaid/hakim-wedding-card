import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hana dan Hakim — jemputan walimatulurus 26 September 2026";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const manstein = readFile(join(process.cwd(), "public/fonts/Manstein.ttf"));
const geist = readFile(join(process.cwd(), "public/fonts/Geist-Regular.ttf"));
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hakimhana.netlify.app";
const asset = (path: string) => `${siteUrl}${path}`;

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#594722", background: "#fffdf7", fontFamily: "Geist", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 22, border: "1px solid rgba(173,135,61,.42)", display: "flex" }} />
      <img src={asset("/images/invitation/cinematic-opening/garden-vignette.png")} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "fill", opacity: .58, display: "flex" }} />
      <img src={asset("/images/invitation/cinematic-opening/botanical-rear-left.png")} alt="" style={{ position: "absolute", left: -105, bottom: -165, width: 420, height: 650, objectFit: "contain", opacity: .92, transform: "rotate(-8deg)", display: "flex" }} />
      <img src={asset("/images/invitation/cinematic-opening/botanical-rear-right.png")} alt="" style={{ position: "absolute", right: -105, bottom: -165, width: 420, height: 650, objectFit: "contain", opacity: .92, transform: "scaleX(-1) rotate(-8deg)", display: "flex" }} />
      <div style={{ position: "relative", width: 760, height: 470, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "42px 72px" }}>
        <div style={{ fontFamily: "Geist", fontSize: 22, letterSpacing: 8, color: "#b28743", display: "flex" }}>WALIMATULURUS</div>
        <div style={{ fontFamily: "Manstein", fontWeight: 500, fontSize: 92, lineHeight: 1, color: "#5e482b", display: "flex", marginTop: 22 }}>Hana <span style={{ fontFamily: "Geist", fontWeight: 400, fontSize: 56, color: "#b28743", margin: "0 18px", display: "flex" }}>&amp;</span> Hakim</div>
        <div style={{ width: 230, height: 1, background: "#c29a54", opacity: .75, display: "flex", marginTop: 30, marginBottom: 24 }} />
        <div style={{ fontFamily: "Geist", fontSize: 18, letterSpacing: 4, color: "#7b653f", display: "flex" }}>JEMPUTAN PERKAHWINAN</div>
        <div style={{ fontFamily: "Geist", fontSize: 21, letterSpacing: 3, color: "#9d793b", display: "flex", marginTop: 22 }}>26 SEPTEMBER 2026 · KUALA LUMPUR</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Manstein", data: await manstein, weight: 500, style: "normal" }, { name: "Geist", data: await geist, weight: 400, style: "normal" }] },
  );
}
