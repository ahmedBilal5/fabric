/** Contrast helpers for the docs pages that show colors (Design tokens, the theme builder). */
import { decomposeColor, getContrastRatio } from "@mui/material/styles";

function toHex(rgb: number[]): string {
  return `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

/** A color as an opaque hex value, with any transparency blended over `under`. */
export function flatten(color: string, under: string): string {
  const { values, type } = decomposeColor(color);
  const [r, g, b] = values as number[];
  const a = type === "rgba" || type === "hsla" ? (values[3] ?? 1) : 1;
  if (a >= 1) return toHex([r, g, b]);
  const base = decomposeColor(under).values as number[];
  return toHex([r, g, b].map((c, i) => c * a + base[i] * (1 - a)));
}

/** The contrast ratio of `ink` drawn on `fill`, with transparency blended in (`fill` over white). */
export function contrast(ink: string, fill: string): number {
  const solidFill = flatten(fill, "#FFFFFF");
  return getContrastRatio(flatten(ink, solidFill), solidFill);
}
