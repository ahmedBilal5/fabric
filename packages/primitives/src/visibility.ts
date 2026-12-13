import type { Breakpoint } from "./system";

/**
 * The `display` value per breakpoint for `FabricShow` (`mode: "block"`) and `FabricHide`
 * (`mode: "none"`). `above` includes its breakpoint; `below` stops just under its own,
 * like MUI's `down` and `between`.
 */
export const BP_ORDER: Breakpoint[] = ["xs", "sm", "md", "lg", "xl", "2xl"];

// For Show: display = 'none' outside the range, 'block' inside.
// For Hide: display = 'block' outside the range, 'none' inside.
export function buildDisplaySx(
  above: Breakpoint | undefined,
  below: Breakpoint | undefined,
  mode: "block" | "none",
): { display: string | Record<string, string> } {
  const visible = mode === "block" ? "block" : "none";
  const hidden = mode === "block" ? "none" : "block";

  if (above && below) {
    const result: Record<string, string> = {};
    const startIdx = BP_ORDER.indexOf(below);
    const endIdx = BP_ORDER.indexOf(above);
    for (let i = 0; i < BP_ORDER.length; i++) {
      result[BP_ORDER[i]] = i >= endIdx && i < startIdx ? visible : hidden;
    }
    return { display: result };
  }

  if (above) {
    const result: Record<string, string> = {};
    const idx = BP_ORDER.indexOf(above);
    for (let i = 0; i < BP_ORDER.length; i++) {
      result[BP_ORDER[i]] = i >= idx ? visible : hidden;
    }
    return { display: result };
  }

  if (below) {
    const result: Record<string, string> = {};
    const idx = BP_ORDER.indexOf(below);
    for (let i = 0; i < BP_ORDER.length; i++) {
      result[BP_ORDER[i]] = i < idx ? visible : hidden;
    }
    return { display: result };
  }

  return { display: visible };
}
