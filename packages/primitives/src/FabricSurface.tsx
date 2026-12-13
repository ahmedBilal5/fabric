import { Paper, type PaperProps } from "@mui/material";
import React from "react";

type SurfaceVariant = "primary" | "secondary" | "outlined";

export interface FabricSurfaceProps extends Omit<PaperProps, "variant"> {
  /**
   * Visual treatment. `'primary'` is the paper color with a shadow (`elevation`, default 1).
   * `'secondary'` is the page's background tint with no shadow unless `elevation` is set,
   * for grouping content. `'outlined'` is a border with no shadow.
   * @default 'primary'
   */
  variant?: SurfaceVariant;
}

/**
 * A themed content area: elevated, tinted or outlined. Wraps MUI `Paper`.
 *
 * @example
 * <FabricSurface variant="outlined" sx={{ p: 2 }}>
 *   <FabricText>Card content</FabricText>
 * </FabricSurface>
 */
export const FabricSurface = React.forwardRef<HTMLDivElement, FabricSurfaceProps>(
  function FabricSurface({ variant = "primary", elevation, sx, ...rest }, ref) {
    const isOutlined = variant === "outlined";
    const isSecondary = variant === "secondary";
    const baseSx = isOutlined
      ? { border: 1, borderColor: "divider" }
      : isSecondary
        ? { bgcolor: "background.default" }
        : {};
    return (
      <Paper
        ref={ref}
        elevation={isOutlined ? 0 : (elevation ?? (isSecondary ? 0 : 1))}
        sx={[baseSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
        {...rest}
      />
    );
  },
);
