/** The localStorage key for the site's appearance (mode and brand). */
export const APPEARANCE_STORAGE_KEY = "fabric-site-appearance";

/**
 * Runs in the `<head>` of every site page and example frame, before the first paint, so
 * a page in dark mode never shows light while it loads. It sets the same classes as
 * `applyScheme` in `src/appearance.ts`. The Vite config inlines it into each HTML entry.
 */
export const APPEARANCE_HEAD_SCRIPT = `(() => {
  var mode = "system";
  try {
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(APPEARANCE_STORAGE_KEY)}) || "{}");
    if (saved.mode === "light" || saved.mode === "dark") mode = saved.mode;
  } catch (e) {}
  var dark = mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.add(dark ? "dark" : "light");
})();`;
