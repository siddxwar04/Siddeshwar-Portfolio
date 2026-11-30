import { ImageResponse } from "next/og";
import { Mark, loadFonts } from "./_og/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<Mark size={size.width} />, { ...size, fonts: await loadFonts() });
}
