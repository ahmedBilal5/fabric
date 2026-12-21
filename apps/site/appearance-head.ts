import { BRAND_PALETTES } from "../../.storybook/brand-palettes";

/** The localStorage key for the site's appearance (mode and brand). */
export const APPEARANCE_STORAGE_KEY = "fabric-site-appearance";

/**
 * Runs in the `<head>` of every site page and example frame, before the first paint, so
 * a page never shows another mode or brand while it loads. It sets the same class and
 * `data-brand` attribute as `applyAppearance` in `src/appearance.ts`. The Vite config
 * inlines it into each HTML entry.
 */
export const APPEARANCE_HEAD_SCRIPT = `(() => {
  var mode = "system";
  var brand = "fabric";
  try {
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(APPEARANCE_STORAGE_KEY)}) || "{}");
    if (saved.mode === "light" || saved.mode === "dark") mode = saved.mode;
    if (${JSON.stringify(Object.keys(BRAND_PALETTES))}.indexOf(saved.brand) >= 0) brand = saved.brand;
  } catch (e) {}
  var dark = mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  var root = document.documentElement;
  root.classList.add(dark ? "dark" : "light");
  root.setAttribute("data-brand", brand);
})();`;
