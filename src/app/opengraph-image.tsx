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
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#070d1a",
        color: "#e8eef8",
        padding: 72,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage:
            "linear-gradient(#243049 1px, transparent 1px), linear-gradient(90deg, #243049 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.35,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: 22,
            color: "#3ec8ff",
            marginBottom: 20,
          }}
        >
          hot reload · {profile.releaseLine}
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            outline: "2px solid #3ec8ff",
            boxShadow: "inset 0 0 0 6px rgba(201,180,74,0.2)",
            padding: "8px 16px",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 12,
          }}
        >
          {profile.givenName}
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            outline: "2px solid #3ec8ff",
            boxShadow: "inset 0 0 0 6px rgba(201,180,74,0.2)",
            padding: "8px 16px",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          {profile.familyName}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#3ec8ff",
            marginBottom: 12,
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#a8b4c8",
          }}
        >
          {profile.availability}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: 140,
          height: 280,
          flexShrink: 0,
          border: "3px solid #243049",
          borderRadius: 28,
          padding: 8,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            borderRadius: 18,
            background: "#0b1224",
            border: "1px solid #243049",
          }}
        />
      </div>
    </div>,
    size,
  );
}
