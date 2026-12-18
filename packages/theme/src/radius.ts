import { radii } from "@fabric-kit/design-tokens";

// The theme's base radius, `theme.shape.borderRadius`, as the CSS variable MUI emits for it.
// The fallback keeps corners right when a component renders without Fabric's theme.
const BASE = `var(--mui-shape-borderRadius, ${radii.md}px)`;

const times = (factor: number) => `calc(${BASE} * ${factor})`;

/**
 * Corner radii that follow the theme's `shape.borderRadius`, for `sx`, `styled` and style
 * overrides. Each step is a fixed multiple of the base, so with Fabric's default base of 4px they
 * match the `radii` tokens: `sm` 2px, `md` 4px, `lg` 8px, `xl` 12px, `2xl` 16px, `3xl` 24px.
 * `none` and `full` (pills and circles) don't scale.
 *
 * Use `radius` in components so an app's `createFabricTheme({ shape: { borderRadius } })` rounds
 * them. Use the `radii` tokens from `@fabric-kit/design-tokens` for a corner that must stay fixed.
 *
 * @example
 * <Box sx={{ borderRadius: radius.lg }} />
 */
export const radius = {
  none: "0px",
  sm: times(0.5),
  md: BASE,
  lg: times(2),
  xl: times(3),
  "2xl": times(4),
  "3xl": times(6),
  full: `${radii.full}px`,
} as const;

/** A step of the `radius` scale. */
export type RadiusKey = keyof typeof radius;

/** A radius that isn't on the scale, as a multiple of the theme's base: `radiusTimes(1.5)` is 6px at the default base. */
export function radiusTimes(factor: number): string {
  return times(factor);
}
