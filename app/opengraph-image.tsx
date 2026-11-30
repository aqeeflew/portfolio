import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const dynamic = "force-static";
export const alt = `${site.fullName} — Cybersecurity & Web`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview card (WhatsApp, LinkedIn, X) generated at build time. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          background: "radial-gradient(900px 600px at 15% 10%, rgba(52,211,153,0.28), transparent 70%), #0b1020",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#34d399", fontFamily: "monospace", letterSpacing: 2 }}>
          aqeef@soc:~$ whoami
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 84, fontWeight: 800, letterSpacing: -2, color: "#fff" }}>
          {site.fullName}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 38, color: "#22d3ee", fontWeight: 600 }}>
          {site.roles.slice(0, 2).join(" · ")}
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: "#94a3b8" }}>
          CompTIA Security+ · i-Hack 2026 3rd Place · NEXSEC 2026
        </div>
      </div>
    ),
    size
  );
}
