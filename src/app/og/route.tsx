import { ImageResponse } from "next/og";
import { brand, palette } from "@/site.config";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || brand.tagline).slice(0, 90);
  const sub = (searchParams.get("sub") || "A share of every order funds dog rescue and welfare.").slice(0, 120);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: palette.teal,
          color: palette.paper,
          padding: 72,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: palette.paper, display: "flex" }} />
          {brand.name}
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, fontWeight: 700 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 32, color: palette.paper }}>{sub}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
