import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Samia Jannat | Brand & Digital Marketing";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const imageBuffer = await readFile(
    join(process.cwd(), "public", "samia-dp.jpg")
  );
  const photoDataUri = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #FF2E93 0%, #B0125F 58%, #120A10 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "660px",
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#120A10",
              color: "#FFE4F0",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              alignSelf: "flex-start",
            }}
          >
            Brand &amp; Digital Marketing
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                fontSize: "88px",
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: "-2px",
                textTransform: "uppercase",
              }}
            >
              SAMIA JANNAT
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#FFE4F0",
                lineHeight: 1.25,
              }}
            >
              Marketing since class 7. Built for the boardroom.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#FFE4F0",
            }}
          >
            <span>17,000+ Videos</span>
            <span>•</span>
            <span>1M+ Audience</span>
            <span>•</span>
            <span>1st Place Case Champion</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: "12px",
            borderRadius: "28px",
            backgroundColor: "#120A10",
            boxShadow: "0 24px 60px rgba(18, 10, 16, 0.45)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoDataUri}
            alt="Samia Jannat"
            width={380}
            height={450}
            style={{
              objectFit: "cover",
              objectPosition: "top",
              borderRadius: "20px",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
