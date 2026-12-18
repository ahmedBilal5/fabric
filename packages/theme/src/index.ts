// MUI type augmentations (palette, breakpoints, chip). A real import so tsc emits them to dist.
import "./mui-overrides";

export { baseThemeOptions, createFabricTheme, theme } from "./create-theme";
export { FabricThemeModeSwitcher } from "./mode-switcher";

export type { FabricDesignSystemProviderProps } from "./provider";
export { FabricDesignSystemProvider, useSafeThemeMode, useThemeMode } from "./provider";
export { type RadiusKey, radius, radiusTimes } from "./radius";
export { textVariantStyle } from "./text-style";
export { useBreakpoint } from "./use-breakpoint";
