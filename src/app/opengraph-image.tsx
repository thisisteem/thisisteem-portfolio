import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";

export const dynamic = "force-static";

export const alt =
  "Chakphet Phachanawan — Mobile / Flutter / Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const profile = getProfile();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#070d1a",
        color: "#e8eef8",
        padding: 80,
      }}
    >
      <div style={{ fontSize: 56, fontWeight: 700 }}>{profile.name}</div>
      <div style={{ fontSize: 28, color: "#3ec8ff", marginTop: 16 }}>
        {profile.role}
      </div>
      <div style={{ fontSize: 22, color: "#a8b4c8", marginTop: 24 }}>
        {profile.pitch}
      </div>
    </div>,
    size,
  );
}
