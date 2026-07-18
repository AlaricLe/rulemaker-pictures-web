import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#080808",
          color: "#f2f2f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#c62c58",
            }}
          />
          <span style={{ fontSize: 22, letterSpacing: 2, color: "#847d7e" }}>
            RECORDING — HANOI, VIETNAM
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 600, marginTop: 28, maxWidth: 920 }}>
          RulerMaker Pictures
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 20, maxWidth: 760, color: "#c9c9c9" }}>
          TV commercials, films, and music videos that don&apos;t look like everyone else&apos;s.
        </div>
      </div>
    ),
    { ...size },
  );
}
