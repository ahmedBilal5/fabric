import { type TextVariant, type TextVariantKey, textVariant } from "@fabric-kit/design-tokens";
import type { Theme } from "@mui/material/styles";

/** Text styles set in the heading font: the display, page title and heading styles. */
const HEADING = /^(display|pageTitle|heading)/;

/**
 * A Fabric text style (`textVariant` from `@fabric-kit/design-tokens`) with the theme's font:
 * the heading font (`typography.h6`) for display, page title and heading styles, and the body
 * font for the others. Use it instead of spreading the token, so a theme's
 * `typography.fontFamily` applies.
 *
 * @example
 * const sx = (theme: Theme) => ({ ...textVariantStyle(theme, "bodyMd"), color: "text.secondary" });
 */
export function textVariantStyle<K extends TextVariantKey>(
  theme: Theme,
  variant: K,
): Omit<TextVariant[K], "fontFamily"> & { fontFamily: string | undefined } {
  const fontFamily: string | undefined = HEADING.test(variant)
    ? theme.typography.h6.fontFamily
    : theme.typography.fontFamily;
  return { ...textVariant[variant], fontFamily };
}
