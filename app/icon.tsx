import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "#111512",
          border: "2px solid #a8e063",
          color: "#a8e063",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        RI
      </div>
    ),
    size,
  );
}
