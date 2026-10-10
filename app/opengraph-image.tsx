import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "64px", background: "#090b0a", color: "#f3f5f0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#a8e063", fontSize: 24 }}><span>RAND ISSA</span><span>Dubai, UAE</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700 }}>{profile.title}</div>
          <div style={{ display: "flex", fontSize: 44, color: "#a8e063" }}>{profile.specialty}</div>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #344036", paddingTop: "28px", color: "#9ca59e", fontSize: 24 }}>C# · .NET · Python · OpenAI · PostgreSQL</div>
      </div>
    ),
    size,
  );
}
