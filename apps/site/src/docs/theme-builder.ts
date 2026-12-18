/**
 * The theme builder's logic, kept apart from its UI so it can be tested: the choices, the
 * `createFabricTheme` options they make (only what differs from Fabric's theme), the code printed for those options, and the contrast
 * of the chosen colors. The preview and the copied code come from the same options object.
 */
import { createFabricTheme, theme as fabricTheme } from "@fabric-kit/theme";
import type { Palette, ThemeOptions } from "@mui/material/styles";
import { contrast } from "./contrast";

export type Mode = "light" | "dark";
export type BrandKey = "primary" | "secondary";

/** A font choice. Fabric's own font is Geist, which the app loads; the others are system fonts. */
export interface FontChoice {
  key: string;
  label: string;
  /** The CSS font stack, or undefined for Fabric's default. */
  stack?: string;
}

export const FONTS: FontChoice[] = [
  { key: "geist", label: "Geist (Fabric's default)" },
  {
    key: "system",
    label: "System UI",
    stack: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  { key: "serif", label: "Georgia (serif)", stack: "Georgia, 'Times New Roman', serif" },
  { key: "mono", label: "Monospace", stack: "ui-monospace, SFMono-Regular, Menlo, monospace" },
];

export interface BuilderState {
  colors: Record<BrandKey, Record<Mode, string>>;
  /** A `FONTS` key. */
  font: string;
  /** The base corner radius in pixels, `shape.borderRadius`. Fabric's radius scale is built from it. */
  radius: number;
}

/** The range the radius control offers, in pixels. */
export const RADIUS_RANGE = { min: 0, max: 16 } as const;

type Schemes = Record<Mode, { palette: Palette }>;
const schemesOf = (theme: unknown) => (theme as { colorSchemes: Schemes }).colorSchemes;

const fabricSchemes = schemesOf(fabricTheme);

/** Fabric's own brand colors, font and radius. */
export const DEFAULTS: BuilderState = {
  colors: {
    primary: {
      light: fabricSchemes.light.palette.primary.main.toUpperCase(),
      dark: fabricSchemes.dark.palette.primary.main.toUpperCase(),
    },
    secondary: {
      light: fabricSchemes.light.palette.secondary.main.toUpperCase(),
      dark: fabricSchemes.dark.palette.secondary.main.toUpperCase(),
    },
  },
  font: "geist",
  radius: fabricTheme.shape.borderRadius as number,
};

/** A six-digit hex color, such as `#1D5FBF`. */
export const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

/** The `createFabricTheme` options for the choices. */
export function builderOptions(state: BuilderState): ThemeOptions {
  const palette = (mode: Mode) => ({
    primary: { main: state.colors.primary[mode] },
    secondary: { main: state.colors.secondary[mode] },
  });
  const options: ThemeOptions = {
    colorSchemes: { light: { palette: palette("light") }, dark: { palette: palette("dark") } },
  };
  const stack = FONTS.find((f) => f.key === state.font)?.stack;
  if (stack) options.typography = { fontFamily: stack };
  if (state.radius !== DEFAULTS.radius) options.shape = { borderRadius: state.radius };
  return options;
}

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

/** A value as a JavaScript literal, indented by two spaces a level. */
function literal(value: unknown, indent = ""): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  const inner = `${indent}  `;
  const entries = Object.entries(value as Record<string, unknown>).map(
    ([key, v]) =>
      `${inner}${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${literal(v, inner)},`,
  );
  return `{\n${entries.join("\n")}\n${indent}}`;
}

/** The code to copy: a module that exports the theme built from these options. */
export function themeCode(options: ThemeOptions): string {
  return `import { createFabricTheme } from "@fabric-kit/theme";\n\nexport const theme = createFabricTheme(${literal(options)});\n`;
}

/** One contrast check for a chosen color. */
export interface ContrastCheck {
  key: BrandKey;
  mode: Mode;
  /** `label`: the text MUI picks for the color (button labels). `text`: the color as text on the page. */
  kind: "label" | "text";
  ratio: number;
  /** The ratio needed. */
  needs: number;
}

/**
 * The contrast of each chosen color in the built theme: the label MUI picks for it (button
 * text) and the color used as text on the page (text buttons, links and tabs).
 */
export function contrastChecks(options: ThemeOptions): ContrastCheck[] {
  const schemes = schemesOf(createFabricTheme(options));
  return (["primary", "secondary"] as const).flatMap((key) =>
    (["light", "dark"] as const).flatMap((mode) => {
      const p = schemes[mode].palette;
      return [
        {
          key,
          mode,
          kind: "label" as const,
          ratio: contrast(p[key].contrastText, p[key].main),
          needs: 4.5,
        },
        {
          key,
          mode,
          kind: "text" as const,
          ratio: contrast(p[key].main, p.background.paper),
          needs: 4.5,
        },
      ];
    }),
  );
}
