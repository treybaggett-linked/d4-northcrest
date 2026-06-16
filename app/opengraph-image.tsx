import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#111827",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: "#ffffff",
          }}
        />

        {/* Wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "auto",
            marginTop: "16px",
          }}
        >
          <span
            style={{
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 700,
              fontFamily: "sans-serif",
              letterSpacing: "-0.5px",
            }}
          >
            Northcrest Advisors
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              color: "#ffffff",
              fontSize: 52,
              fontWeight: 700,
              fontFamily: "sans-serif",
              lineHeight: 1.15,
              letterSpacing: "-1px",
              maxWidth: "800px",
            }}
          >
            Accounting, Tax &amp; Advisory
          </span>
          <span
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 26,
              fontFamily: "sans-serif",
              maxWidth: "700px",
              lineHeight: 1.4,
            }}
          >
            Built for growing businesses that need a financial partner, not just
            a number cruncher.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
