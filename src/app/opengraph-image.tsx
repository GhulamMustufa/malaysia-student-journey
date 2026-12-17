import { ImageResponse } from "next/og";

export const alt =
  "Malaysia Student Journey — Malaysia Student Visa Guide. 8 steps, 35 universities, in English, Urdu and Roman Urdu.";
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
          backgroundColor: "#f7f5ef",
          color: "#14201a",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ width: 18, height: "100%", backgroundColor: "#0a4f40" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px 76px",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 25,
              letterSpacing: 5,
              color: "#0a4f40",
              textTransform: "uppercase",
              fontFamily: "Arial, sans-serif",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                backgroundColor: "#0a4f40",
                transform: "rotate(45deg)",
                marginRight: 18,
              }}
            />
            Free community guide
          </div>
          <div style={{ fontSize: 88, lineHeight: 1.05, marginTop: 30, maxWidth: 980 }}>
            Malaysia Student Journey
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.35,
              marginTop: 26,
              color: "#43534a",
              fontFamily: "Arial, sans-serif",
              maxWidth: 920,
            }}
          >
            Malaysia Student Visa Guide — from choosing a university to your
            Student Pass, made simple.
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 42,
              padding: "14px 26px",
              border: "2px solid #0a4f40",
              borderRadius: 999,
              fontSize: 27,
              color: "#0a4f40",
              fontFamily: "Arial, sans-serif",
              fontWeight: 700,
            }}
          >
            8 steps · 35 universities · English / اردو / Roman Urdu
          </div>
          <div
            style={{
              marginTop: 44,
              fontSize: 26,
              color: "#5b6b61",
              fontFamily: "Arial, sans-serif",
            }}
          >
            guide.ghulam-mustafa.com
          </div>
        </div>
      </div>
    ),
    size,
  );
}
