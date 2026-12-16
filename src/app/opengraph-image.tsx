import { ImageResponse } from "next/og";

export const alt = "Malaysia Student Journey — Your journey, made simple.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#0a101d",
          color: "#f4ead8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 6,
            color: "#c9a86a",
            textTransform: "uppercase",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Free community guide
        </div>
        <div style={{ fontSize: 84, lineHeight: 1.08, marginTop: 28, maxWidth: 900 }}>
          Your journey, made simple.
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 30,
            color: "#cbd5e1",
            fontFamily: "Arial, sans-serif",
            maxWidth: 860,
          }}
        >
          University to Student Pass — eight clear steps in English, Urdu and Roman Urdu.
        </div>
        <div
          style={{
            marginTop: 56,
            height: 2,
            width: 220,
            backgroundColor: "#c9a86a",
          }}
        />
        <div
          style={{
            marginTop: 26,
            fontSize: 24,
            color: "#94a3b8",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Malaysia Student Journey · malaysia-student.ghulam-mustafa.com
        </div>
      </div>
    ),
    size,
  );
}
