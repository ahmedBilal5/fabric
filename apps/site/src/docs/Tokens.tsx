/**
 * Swatches and scales for the Design tokens page. Everything is read from the themes and
 * tokens when the page is prerendered, and every contrast ratio is computed here, so the
 * page can't drift from the code.
 */
import { fontSize, radii, shadows, spacing, textVariant } from "@fabric-kit/design-tokens";
import { decomposeColor, getContrastRatio, type Palette } from "@mui/material/styles";
import type { CSSProperties, ReactNode } from "react";
import { BRAND_PALETTES, type BrandName } from "../../../../.storybook/brand-palettes";
import { brandTheme } from "../themes";

type Mode = "light" | "dark";

/** A color as an opaque hex value, with any transparency blended over `under`. */
function flatten(color: string, under: string): string {
  const { values, type } = decomposeColor(color);
  const [r, g, b] = values as number[];
  const a = type === "rgba" || type === "hsla" ? (values[3] ?? 1) : 1;
  if (a >= 1) return toHex([r, g, b]);
  const base = decomposeColor(under).values as number[];
  return toHex([r, g, b].map((c, i) => c * a + base[i] * (1 - a)));
}

function toHex(rgb: number[]): string {
  return `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

interface Swatch {
  /** The fill. */
  fill: string;
  /** The color drawn on the fill: text, or the fill itself for lines and chart marks. */
  ink: string;
  /** The ratio needed: 4.5 for text, 3 for large text and graphics, none for decoration. */
  needs?: 4.5 | 3;
}

interface Row {
  name: string;
  note?: string;
  /** A line or mark drawn on the fill, rather than text. */
  mark?: boolean;
  get: (p: Palette) => Swatch;
}

interface Group {
  title: string;
  rows: Row[];
}

const FEEDBACK = ["error", "warning", "info", "success"] as const;
const STATUSES = [
  "queued",
  "running",
  "success",
  "warning",
  "cancelled",
  "error",
  "suspended",
  "archived",
  "unknown",
] as const;
const STATUS_TEXT = ["running", "success", "warning", "cancelled", "error"] as const;

type SemanticPalette = Record<string, { main: string; bg: string; text?: string }>;
const semantic = (p: Palette) => (p as unknown as { semantic: SemanticPalette }).semantic;
const chart = (p: Palette) => (p as unknown as { chart: { categorical: string[] } }).chart;

const GROUPS: Group[] = [
  {
    title: "Brand",
    rows: (["primary", "secondary"] as const).map((key) => ({
      name: `${key}.main`,
      note: `with ${key}.contrastText`,
      get: (p) => ({ fill: p[key].main, ink: p[key].contrastText, needs: 4.5 }),
    })),
  },
  {
    title: "Feedback",
    rows: FEEDBACK.map((key) => ({
      name: `${key}.main`,
      note: `with ${key}.contrastText`,
      get: (p) => ({ fill: p[key].main, ink: p[key].contrastText, needs: 4.5 }),
    })),
  },
  {
    title: "Surfaces and text",
    rows: [
      {
        name: "background.default",
        note: "with text.primary",
        get: (p) => ({ fill: p.background.default, ink: p.text.primary, needs: 4.5 }),
      },
      {
        name: "background.paper",
        note: "with text.primary",
        get: (p) => ({ fill: p.background.paper, ink: p.text.primary, needs: 4.5 }),
      },
      {
        name: "text.secondary",
        note: "on background.paper",
        get: (p) => ({ fill: p.background.paper, ink: p.text.secondary, needs: 4.5 }),
      },
      {
        name: "text.disabled",
        note: "on background.paper; disabled text has no minimum",
        get: (p) => ({ fill: p.background.paper, ink: p.text.disabled }),
      },
      {
        name: "divider",
        note: "on background.paper; decorative",
        mark: true,
        get: (p) => ({ fill: p.background.paper, ink: p.divider }),
      },
    ],
  },
  {
    title: "Status",
    rows: STATUSES.map((key) => ({
      name: `semantic.${key}.main`,
      note: "dot or icon on background.paper",
      mark: true,
      get: (p) => ({ fill: p.background.paper, ink: semantic(p)[key].main, needs: 3 as const }),
    })),
  },
  {
    title: "Status text",
    rows: STATUS_TEXT.map((key) => ({
      name: `semantic.${key}.text`,
      note: `on semantic.${key}.bg`,
      get: (p) => {
        const s = semantic(p)[key];
        return { fill: flatten(s.bg, p.background.paper), ink: s.text ?? s.main, needs: 4.5 };
      },
    })),
  },
  {
    title: "Chart series",
    rows: Array.from({ length: 8 }, (_, i) => ({
      name: `chart.categorical[${i}]`,
      note: "mark on background.paper",
      mark: true,
      get: (p) => ({ fill: p.background.paper, ink: chart(p).categorical[i], needs: 3 as const }),
    })),
  },
];

function SwatchCell({ swatch, text }: { swatch: Swatch; text: boolean }) {
  const fill = flatten(swatch.fill, "#FFFFFF");
  const ink = flatten(swatch.ink, fill);
  const ratio = getContrastRatio(ink, fill);
  const passes = swatch.needs === undefined || ratio >= swatch.needs;
  const chip: CSSProperties = {
    display: "inline-grid",
    placeItems: "center",
    inlineSize: "2.75rem",
    blockSize: "1.75rem",
    marginInlineEnd: "0.5rem",
    verticalAlign: "middle",
    borderRadius: 6,
    background: fill,
    color: ink,
    boxShadow: "inset 0 0 0 1px rgb(127 127 127 / 0.35)",
    fontWeight: 600,
  };
  return (
    <td>
      <span style={chip} aria-hidden="true">
        {text ? (
          "Aa"
        ) : (
          <span style={{ inlineSize: "1.75rem", blockSize: 4, borderRadius: 2, background: ink }} />
        )}
      </span>
      <code>{text ? fill : ink}</code>{" "}
      <span style={{ whiteSpace: "nowrap" }}>
        {ratio.toFixed(1)}:1
        {swatch.needs !== undefined && (passes ? " ✓" : ` (below ${swatch.needs}:1)`)}
      </span>
    </td>
  );
}

/** One table per brand: every palette color, light and dark, with its contrast ratio. */
export function BrandPalettes() {
  return (
    <>
      {(Object.keys(BRAND_PALETTES) as BrandName[]).map((brand) => {
        const schemes = (
          brandTheme(brand) as unknown as { colorSchemes: Record<Mode, { palette: Palette }> }
        ).colorSchemes;
        return (
          <section key={brand}>
            <h3>{BRAND_PALETTES[brand].title}</h3>
            {GROUPS.map((group) => (
              <Table key={group.title} caption={`${BRAND_PALETTES[brand].title}: ${group.title}`}>
                <thead>
                  <tr>
                    <th scope="col">{group.title}</th>
                    <th scope="col">Light</th>
                    <th scope="col">Dark</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => (
                    <tr key={row.name}>
                      <th scope="row" style={{ fontWeight: 400, whiteSpace: "normal" }}>
                        <code>{row.name}</code>
                        {row.note && <div style={{ opacity: 0.7 }}>{row.note}</div>}
                      </th>
                      {(["light", "dark"] as const).map((mode) => {
                        const swatch = row.get(schemes[mode].palette);
                        return <SwatchCell key={mode} swatch={swatch} text={!row.mark} />;
                      })}
                    </tr>
                  ))}
                </tbody>
              </Table>
            ))}
          </section>
        );
      })}
    </>
  );
}

function Table({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: lets keyboard users scroll a wide table
    <div className="prose__table" tabIndex={0}>
      <table>
        <caption className="visually-hidden">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

const bar = (width: number): CSSProperties => ({
  display: "inline-block",
  inlineSize: width,
  blockSize: 12,
  borderRadius: 2,
  background: "var(--mui-palette-primary-main)",
  verticalAlign: "middle",
});

/** The spacing scale, drawn at size. */
export function SpacingScale() {
  return (
    <Table caption="Spacing scale">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Value</th>
          <th scope="col">At size</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(spacing).map(([name, value]) => (
          <tr key={name}>
            <td>
              <code>spacing.{name}</code>
            </td>
            <td>{value}px</td>
            <td>
              <span style={bar(value)} aria-hidden="true" />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

const box = (extra: CSSProperties): CSSProperties => ({
  display: "inline-block",
  inlineSize: 64,
  blockSize: 40,
  verticalAlign: "middle",
  background: "var(--mui-palette-background-paper)",
  ...extra,
});

/** The radius scale, drawn at size. */
export function RadiusScale() {
  return (
    <Table caption="Radius scale">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Value</th>
          <th scope="col">At size</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(radii).map(([name, value]) => (
          <tr key={name}>
            <td>
              <code>radii.{name}</code>
            </td>
            <td>{value}px</td>
            <td>
              <span
                style={box({
                  borderRadius: value,
                  border: "2px solid var(--mui-palette-primary-main)",
                })}
                aria-hidden="true"
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/** The shadow scale, drawn at size. */
export function ShadowScale() {
  return (
    <Table caption="Shadow scale">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Value</th>
          <th scope="col">At size</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(shadows).map(([name, value]) => (
          <tr key={name}>
            <td>
              <code>shadows.{name}</code>
            </td>
            <td>
              <code style={{ whiteSpace: "normal" }}>{String(value)}</code>
            </td>
            <td style={{ padding: 16 }}>
              <span style={box({ borderRadius: 8, boxShadow: String(value) })} aria-hidden="true" />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/** The type scale: each text variant and font size, drawn at size. */
export function TypeScale() {
  return (
    <>
      <Table caption="Text variants">
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Size and weight</th>
            <th scope="col">At size</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(textVariant).map(([name, style]) => {
            const s = style as CSSProperties;
            return (
              <tr key={name}>
                <td>
                  <code>textVariant.{name}</code>
                </td>
                <td style={{ whiteSpace: "nowrap" }}>
                  {String(s.fontSize)}, {String(s.fontWeight)}
                </td>
                <td>
                  <span style={{ ...s, color: "var(--mui-palette-text-primary)" }}>
                    Invoice sent to Acme
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      <Table caption="Font sizes">
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value</th>
            <th scope="col">At size</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(fontSize).map(([name, value]) => (
            <tr key={name}>
              <td>
                <code>fontSize.{name}</code>
              </td>
              <td>{String(value)}</td>
              <td>
                <span style={{ fontSize: value, lineHeight: 1.2 }}>Aa</span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
