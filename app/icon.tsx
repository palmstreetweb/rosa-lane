import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

/**
 * Dynamically generates a brand favicon containing the primary initial in vivid red.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: "#FF3B16", // Vivid accent red
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F2F1ED", // Warm off-white
          fontWeight: 900,
          fontFamily: "sans-serif",
          borderRadius: "6px",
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
