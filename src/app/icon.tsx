import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const initials =
    `${siteConfig.person.givenName.at(0) ?? ""}${siteConfig.person.familyName.at(0) ?? ""}`.toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#020617",
          color: "#e4e4e7",
          fontSize: 14,
          fontWeight: 700,
        }}
      >
        {initials}
      </div>
    ),
    { ...size },
  );
}
