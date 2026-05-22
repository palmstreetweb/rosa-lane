import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const runtime = "edge";

/**
 * Dynamic OpenGraph image generator matching the Rosa Lane visual identity.
 * Employs a warm off-white background with vivid red-orange and dark ink typography.
 */
export async function GET() {
  try {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#F2F1ED", // Warm off-white
            padding: "80px",
            border: "16px solid #FF3B16", // Vivid accent border
            boxSizing: "border-box",
          }}
        >
          {/* Top metadata row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "16px",
                fontWeight: 900,
                letterSpacing: "0.15em",
                color: "#1A1A1A",
              }}
            >
              {profile.name}
            </span>
            <span
              style={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: "18px",
                color: "#FF3B16",
              }}
            >
              {profile.role}
            </span>
          </div>

          {/* Central display typography */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
            }}
          >
            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "110px",
                fontWeight: "900",
                color: "#FF3B16",
                letterSpacing: "-0.04em",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              {profile.heroWord}
            </h1>
          </div>

          {/* Bottom attribution row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              width: "100%",
            }}
          >
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                color: "#1A1A1A",
                opacity: 0.6,
              }}
            >
              {profile.location}
            </span>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "12px",
                fontWeight: 900,
                letterSpacing: "0.1em",
                color: "#1A1A1A",
              }}
            >
              PALM STREET WEB — DESIGN TEMPLATE
            </span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    console.error("Failed to generate OG image:", error);
    return new Response("Failed to generate OpenGraph image", { status: 500 });
  }
}
