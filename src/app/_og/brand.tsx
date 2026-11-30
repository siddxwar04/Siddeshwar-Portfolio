import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared by icon.tsx, apple-icon.tsx and opengraph-image.tsx so generated images
// use the same palette and typefaces as the site (see globals.css).
export const palette = {
  bg: "#f4efe6",
  ink: "#14120f",
  inkSoft: "rgba(20, 18, 15, 0.62)",
  line: "rgba(20, 18, 15, 0.16)",
  accent: "#ff4b26",
};

const dir = join(process.cwd(), "src/app/_og");

export async function loadFonts() {
  const [display, mono] = await Promise.all([
    readFile(join(dir, "Fraunces-Medium.woff")),
    readFile(join(dir, "JetBrainsMono-Regular.woff")),
  ]);
  return [
    { name: "Fraunces", data: display, weight: 500 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

export function Mark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.ink,
        color: palette.bg,
        fontFamily: "Fraunces",
        fontSize: size * 0.78,
        lineHeight: 1,
        paddingBottom: size * 0.08,
      }}
    >
      S<span style={{ color: palette.accent }}>.</span>
    </div>
  );
}
