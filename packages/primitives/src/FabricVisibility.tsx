import { Box, type BoxProps } from "@mui/material";
import React from "react";
import type { Breakpoint } from "./system";
import { buildDisplaySx } from "./visibility";

export interface FabricShowProps extends Omit<BoxProps, "display"> {
  /** Show children from this breakpoint up. */
  above?: Breakpoint;
  /** Show children below this breakpoint (not at it), like MUI's `down`. */
  below?: Breakpoint;
}

/**
 * Conditionally renders children via CSS `display` at breakpoints. No JS — no layout shift.
 *
 * @example
 * <FabricShow above="md"><DesktopSidebar /></FabricShow>
 * <FabricShow below="md"><MobileDrawer /></FabricShow>
 */
export const FabricShow = React.forwardRef<HTMLDivElement, FabricShowProps>(function FabricShow(
  { above, below, sx, ...rest },
  ref,
) {
  const displaySx = buildDisplaySx(above, below, "block");
  return <Box ref={ref} sx={[displaySx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...rest} />;
});

export interface FabricHideProps extends Omit<BoxProps, "display"> {
  /** Hide children from this breakpoint up. */
  above?: Breakpoint;
  /** Hide children below this breakpoint (not at it), like MUI's `down`. */
  below?: Breakpoint;
}

/**
 * Hides children via CSS `display: none` at breakpoints. No JS — no layout shift.
 *
 * @example
 * <FabricHide below="md"><WideContent /></FabricHide>
 * <FabricHide above="lg"><CompactContent /></FabricHide>
 */
export const FabricHide = React.forwardRef<HTMLDivElement, FabricHideProps>(function FabricHide(
  { above, below, sx, ...rest },
  ref,
) {
  const displaySx = buildDisplaySx(above, below, "none");
  return <Box ref={ref} sx={[displaySx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...rest} />;
});
