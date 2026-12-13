import { createFabricTheme, theme as fabricTheme } from "@fabric-kit/theme";
import { type Theme, useColorScheme } from "@mui/material/styles";
import { useEffect } from "react";
import { BRAND_PALETTES, type BrandName, schemePalette } from "../../../.storybook/brand-palettes";
import type { Scheme } from "./appearance";

const themes = new Map<BrandName, Theme>();

/** Fabric's theme for a sample brand, built the way an app builds its own. */
export function brandTheme(brand: BrandName): Theme {
  if (brand === "fabric") return fabricTheme;
  let theme = themes.get(brand);
  if (!theme) {
    const p = BRAND_PALETTES[brand];
    theme = createFabricTheme({
      colorSchemes: {
        light: { palette: schemePalette(p.light, "light") },
        dark: { palette: schemePalette(p.dark, "dark") },
      },
    });
    themes.set(brand, theme);
  }
  return theme;
}

/**
 * Sets MUI's color scheme to the site's. Use inside a `ThemeProvider` with
 * `storageManager={null}`, so the site's setting, not MUI's storage, decides it.
 */
export function SyncScheme({ scheme }: { scheme: Scheme }) {
  const { setMode } = useColorScheme();
  useEffect(() => setMode(scheme), [scheme, setMode]);
  return null;
}
