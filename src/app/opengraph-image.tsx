import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — Full-Stack & AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0b", color: "#f2f0eb", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8d8d8d", letterSpacing: 2 }}>
          <span>SHIVAM®</span>
          <span>IT ENGINEER @ KEYSIGHT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3 }}>
          <span>I build full-stack apps with</span>
          <span style={{ color: "#ff6a2b" }}>AI where it matters.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8d8d8d" }}>RAG · AI Agents · Next.js · Django · Docker — mrshivamshaw.vercel.app</div>
      </div>
    ),
    size
  );
}
