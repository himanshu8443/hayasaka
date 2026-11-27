import { ImageResponse } from "next/og";

export function renderOgImage() {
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
          background:
            "linear-gradient(135deg, #020813 0%, #06131f 55%, #07222d 100%)",
          color: "#ffffff",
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
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(0, 230, 230, 0.45)",
              backgroundColor: "rgba(0, 230, 230, 0.12)",
              color: "#00e6e6",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            OPEN-SOURCE MUSIC PLAYER
          </div>
          <div
            style={{
              display: "flex",
              width: "18px",
              height: "18px",
              borderRadius: "999px",
              backgroundColor: "#00e6e6",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "88px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              color: "#ffffff",
            }}
          >
            Hayasaka
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "20px",
              fontSize: "34px",
              fontWeight: 500,
              color: "#cbd5e1",
            }}
          >
            Free Open-Source Music Streaming Web App
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "26px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#94a3b8",
            }}
          >
            Charts · Albums · Artists · Synced Lyrics · Playlists
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              fontWeight: 700,
              color: "#00e6e6",
            }}
          >
            hayasaka.8man.in
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
