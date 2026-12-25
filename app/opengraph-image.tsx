import { ImageResponse } from "next/og";

export const alt =
  "Farid Firdaus | Software Engineer & Application Security";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#E5E4E3",
          color: "#201315",
          fontFamily: "sans-serif",
          border: "18px solid #F3F1ED",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#201315",
                color: "#E5E4E3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              FF
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Farid Firdaus
            </span>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "9999px",
              backgroundColor: "#F3F1ED",
              border: "1px solid rgba(32,19,21,0.18)",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Software Engineer · AppSec
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            I build backend &amp; security systems that protect revenue.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "rgba(32,19,21,0.72)",
            }}
          >
            SaaS engineering · Multi-tenant backends · Application security
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            fontSize: "20px",
            fontWeight: 600,
            color: "rgba(32,19,21,0.78)",
            borderTop: "1px solid rgba(32,19,21,0.18)",
            paddingTop: "28px",
          }}
        >
          <span>16 shipped projects</span>
          <span>3.75 GPA · Informatics</span>
          <span>Remote · UTC+7</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
