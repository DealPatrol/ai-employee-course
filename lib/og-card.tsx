import { courseConfig } from "@/content/course.config";

export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#1c3b32",
        color: "#f4efe6",
        padding: "72px",
      }}
    >
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#f0d7a2" }}>
        Field manual · {courseConfig.priceLabel} one-time
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
        <div style={{ fontSize: 68, lineHeight: 1.02, fontWeight: 600 }}>{courseConfig.title}</div>
        <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.35, color: "#e6dccb" }}>
          Set up and sell an AI receptionist to local businesses.
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24 }}>
        {courseConfig.author.name} · {courseConfig.author.service}
      </div>
    </div>
  );
}
