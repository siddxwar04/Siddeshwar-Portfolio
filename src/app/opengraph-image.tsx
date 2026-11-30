import { ImageResponse } from "next/og";
import { site } from "@/data/content";
import { loadFonts, palette } from "./_og/brand";

export const alt = `${site.hero.fullName} — ${site.hero.role}, ${site.hero.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const label = {
  fontFamily: "JetBrains Mono",
  fontSize: 17,
  letterSpacing: 3,
  color: palette.inkSoft,
};

export default async function OpengraphImage() {
  const metrics = site.hero.metrics.slice(0, 3);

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
          background: palette.bg,
          backgroundImage: `radial-gradient(${palette.line} 1.5px, transparent 1.5px)`,
          backgroundSize: "32px 32px",
          color: palette.ink,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", ...label }}>
          <span>
            {site.hero.role.toUpperCase()} — {site.hero.location.toUpperCase()}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: 10, background: palette.accent }} />
            OPEN TO SDE ROLES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Fraunces",
              fontSize: 168,
              lineHeight: 0.9,
              letterSpacing: -5,
            }}
          >
            {site.hero.name}
            <span style={{ color: palette.accent }}>.</span>
          </div>
          <div
            style={{
              marginTop: 28,
              maxWidth: 940,
              fontFamily: "Fraunces",
              fontSize: 36,
              lineHeight: 1.25,
            }}
          >
            {site.hero.statement}
          </div>
        </div>

        <div style={{ display: "flex", borderTop: `1.5px solid ${palette.line}`, paddingTop: 22 }}>
          {metrics.map((m, i) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                paddingLeft: i === 0 ? 0 : 28,
                borderLeft: i === 0 ? "none" : `1.5px solid ${palette.line}`,
              }}
            >
              <span style={{ fontFamily: "Fraunces", fontSize: 50, lineHeight: 1 }}>{m.value}</span>
              <span style={{ ...label, fontSize: 15, letterSpacing: 1.5, marginTop: 10 }}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await loadFonts() },
  );
}
