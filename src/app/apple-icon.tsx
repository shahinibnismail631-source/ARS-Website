import { ImageResponse } from "next/og";
import { brandColors } from "@/data/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The icon phones use when someone saves the website to their home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#000", alignItems: "flex-end", justifyContent: "center", gap: 8, paddingBottom: 36 }}>
        {[40, 68, 108].map((height, index) => (
          <div key={height} style={{ width: 30, height, background: index === 2 ? brandColors.lime : brandColors.purple }} />
        ))}
      </div>
    ),
    size,
  );
}
