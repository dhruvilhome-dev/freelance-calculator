import { ImageResponse } from "next/og";

export const alt = "Freelance Calc Suite — 2026 & 2027 1099 Tax & Hourly Rate Calculator";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 55%, #083344 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              height: "56px",
              width: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #22d3ee 0%, #2563eb 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#020617",
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            $
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff" }}>
              Freelance Calc Suite
            </div>
            <div
              style={{
                fontSize: "14px",
                letterSpacing: "0.14em",
                color: "#67e8f9",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              Tax &amp; Rate Intelligence
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "58px",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            <div>2026 &amp; 2027 Freelance Tax</div>
            <div>&amp; Hourly Rate Calculator</div>
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1", maxWidth: "900px" }}>
            Model SECA 15.3%, progressive federal &amp; 50-state taxes, 1099 vs. W-2 parity, quarterly 1040-ES Safe Harbor, and S-Corp savings.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "18px", fontWeight: 700 }}>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(34, 211, 238, 0.14)",
              border: "1px solid rgba(34, 211, 238, 0.35)",
              color: "#67e8f9",
            }}
          >
            IRS Rev. Proc. 2025-32 &amp; 2026-35
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#6ee7b7",
            }}
          >
            Free • Browser-Only • 50 States + DC
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
