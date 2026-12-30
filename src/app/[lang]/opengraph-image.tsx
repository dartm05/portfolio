import { ImageResponse } from "next/og";
import { getSite } from "@/content";
import en from "@/content/en.json";
import es from "@/content/es.json";
import { locales } from "./dictionaries";

export const alt = "Daniella Arteaga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Route handlers cannot use `next/root-params` yet, so the language comes from `params`.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { name } = getSite();
  const { hero } = lang === "es" ? es : en;
  const [first, ...rest] = name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(180deg, #17110C 0%, #0F0B08 70%)",
          color: "#F4E9D8",
          position: "relative",
        }}
      >
        <svg
          width="1200"
          height="260"
          viewBox="0 0 1200 260"
          style={{ position: "absolute", left: 0, bottom: 0 }}
        >
          <path d="M0 150 Q300 40 620 130 T1200 90 L1200 260 L0 260 Z" fill="#2B2017" />
          <path d="M0 190 Q380 110 780 175 T1200 150 L1200 260 L0 260 Z" fill="#1F1711" />
          <path d="M0 150 Q300 40 620 130 T1200 90" stroke="#EA862B" strokeWidth="3" fill="none" />
        </svg>
        <div style={{ position: "absolute", top: 70, right: 110, width: 110, height: 110, borderRadius: 55, border: "3px solid #D4A853", display: "flex" }} />
        <div style={{ position: "absolute", top: 120, right: 70, width: 44, height: 44, borderRadius: 22, border: "3px solid #38BDF8", display: "flex" }} />
        <div style={{ display: "flex", fontSize: 26, color: "#38BDF8", letterSpacing: 4, marginBottom: 24 }}>
          {hero.badge}
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 800, lineHeight: 1 }}>
          <span>{first}</span>
          <span style={{ color: "#EA862B", marginLeft: 28 }}>{rest.join(" ")}</span>
        </div>
        <div style={{ display: "flex", fontSize: 38, color: "#C9B8A3", marginTop: 32, maxWidth: 900 }}>
          {hero.role}
        </div>
      </div>
    ),
    { ...size },
  );
}
