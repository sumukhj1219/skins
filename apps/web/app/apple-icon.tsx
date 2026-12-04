import { ImageResponse } from "next/og";
import { LogoMarkOg } from "@/components/logo-mark-og";
import { siteColors } from "@/lib/site-colors";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon: the mark on the site background (iOS rounds the corners).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: siteColors.background,
        }}
      >
        <LogoMarkOg height={84} />
      </div>
    ),
    size,
  );
}
