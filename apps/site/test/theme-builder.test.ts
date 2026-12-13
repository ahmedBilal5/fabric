import { createFabricTheme } from "@fabric-kit/theme";
import type { Palette, ThemeOptions } from "@mui/material/styles";
import { describe, expect, it } from "vitest";
import {
  type BuilderState,
  builderOptions,
  contrastChecks,
  DEFAULTS,
  isHex,
  themeCode,
} from "../src/docs/theme-builder";

/** Runs the printed code's object literal and returns the options it passes. */
function optionsInCode(code: string): ThemeOptions {
  const start = code.indexOf("createFabricTheme(") + "createFabricTheme(".length;
  const end = code.lastIndexOf(");");
  return new Function(`return (${code.slice(start, end)});`)() as ThemeOptions;
}

const CUSTOM: BuilderState = {
  colors: {
    primary: { light: "#1D5FBF", dark: "#8AB4F8" },
    secondary: { light: "#0F766E", dark: "#5EEAD4" },
  },
  font: "serif",
};

const palettes = (options: ThemeOptions) =>
  (
    createFabricTheme(options) as unknown as {
      colorSchemes: Record<"light" | "dark", { palette: Palette }>;
    }
  ).colorSchemes;

describe("theme builder", () => {
  it.each([
    ["Fabric's defaults", DEFAULTS],
    ["a custom brand and font", CUSTOM],
  ])("prints code that passes the same options as the preview (%s)", (_, state) => {
    const options = builderOptions(state);
    expect(optionsInCode(themeCode(options))).toEqual(options);
  });

  it("builds a theme with the chosen colors and font", () => {
    const options = optionsInCode(themeCode(builderOptions(CUSTOM)));
    const schemes = palettes(options);
    expect(schemes.light.palette.primary.main).toBe("#1D5FBF");
    expect(schemes.dark.palette.primary.main).toBe("#8AB4F8");
    expect(schemes.light.palette.secondary.main).toBe("#0F766E");
    expect(schemes.dark.palette.secondary.main).toBe("#5EEAD4");
    const typography = createFabricTheme(options).typography;
    expect(typography.fontFamily).toContain("Georgia");
    expect(typography.h2.fontFamily).toContain("Georgia");
  });

  it("leaves typography out for Fabric's own font", () => {
    expect(builderOptions(DEFAULTS).typography).toBeUndefined();
    expect(themeCode(builderOptions(DEFAULTS))).not.toContain("typography");
  });

  it("computes contrast from the built theme", () => {
    const checks = contrastChecks(builderOptions(DEFAULTS));
    expect(checks).toHaveLength(8);
    const label = checks.find(
      (c) => c.key === "primary" && c.mode === "light" && c.kind === "label",
    );
    // White on Fabric's clay.
    expect(label?.ratio).toBeCloseTo(5.85, 1);
  });

  it("accepts six-digit hex colors only", () => {
    expect(isHex("#1d5fbf")).toBe(true);
    expect(isHex("#1D5")).toBe(false);
    expect(isHex("1D5FBF")).toBe(false);
  });
});
