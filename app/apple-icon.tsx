import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

/**
 * Dynamically generates the Apple Touch Icon (180x180px PNG) using the brand visual colors.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 110,
          background: "#FF3B16", // Vivid accent red
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F2F1ED", // Warm off-white
          fontWeight: 950,
          fontFamily: "sans-serif",
          borderRadius: "36px", // Premium smooth corners
        }}
      >
        R
      </div>
    ),
    {
      ...size,
    }
  );
}
