import { ImageResponse } from "next/og";

export const alt = "Azvyn AI — Intelligent automation. Real business growth.";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(120deg, #070D18 0%, #0B1426 55%, #172B48 100%)",
          color: "#F5F7FB",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "4px",
              background: "#FF6A00",
            }}
          />
          <span
            style={{
              fontSize: "26px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            AZVYN <span style={{ color: "#FF6A00" }}>AI</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            AI agents and automations that capture every lead.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#C5CEDB",
              maxWidth: "820px",
            }}
          >
            Intelligent automation. Real business growth.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #26364D",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8D9AAF",
          }}
        >
          <span>AI Voice Agents · Chatbots · GoHighLevel · n8n Workflows</span>
          <span style={{ color: "#FF8A3D", fontWeight: 700 }}>
            Free 30-Minute Audit
          </span>
        </div>
      </div>
    ),
    size
  );
}
