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
          backgroundColor: "#F4F3EF",
          color: "#171B1F",
          fontFamily: "sans-serif",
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
                borderRadius: "12px",
                backgroundColor: "#171B1F",
                color: "#F4F3EF",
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
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(23,27,31,0.65)",
            }}
          >
            Software Engineer &amp; Application Security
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
            I build secure web products, from polished UI to hardened backend.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "rgba(23,27,31,0.7)",
            }}
          >
            Fullstack engineering, accessible interfaces, secure backends
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            fontSize: "20px",
            fontWeight: 600,
            color: "rgba(23,27,31,0.75)",
            borderTop: "1px solid rgba(23,27,31,0.16)",
            paddingTop: "28px",
          }}
        >
          <span>16 shipped projects</span>
          <span>3.75 GPA, Informatics</span>
          <span>Remote, UTC+7</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
