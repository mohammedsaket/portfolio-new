import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#020617 0%,#0f172a 52%,#1e293b 100%)",
          color: "#f4f4f5",
          fontSize: 52,
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        {siteConfig.name}
        <div
          style={{
            marginTop: 18,
            fontSize: 26,
            fontWeight: 400,
            color: "#a1a1aa",
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.3,
          }}
        >
          {siteConfig.roleTitle}
        </div>
      </div>
    ),
    { ...size },
  );
}
