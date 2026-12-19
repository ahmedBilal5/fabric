// Screenshot tests: each selected story (see stories.mjs) in light and dark mode,
// compared with the PNGs in __screenshots__. See tests/screenshots/README.md.
import { fileURLToPath } from "node:url";
import { expect, test } from "playwright/test";
import { MODES, selectStories, snapshotName } from "./stories.mjs";

// Stories that show "today" or a relative time read the clock, so it is fixed.
const NOW = new Date("2026-01-15T10:00:00Z");
// Hides the click ripples a play function leaves behind.
const stylePath = fileURLToPath(new URL("./screenshot.css", import.meta.url));

for (const id of selectStories()) {
  for (const mode of MODES) {
    test(`${id} (${mode})`, async ({ page }) => {
      await page.clock.setFixedTime(NOW);
      await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
      // storybook-dark-mode reads the mode from here when the preview loads.
      await page.addInitScript((current) => {
        localStorage.setItem("sb-addon-themes-3", JSON.stringify({ current }));
      }, mode);
      await page.goto(`/iframe.html?id=${id}&viewMode=story`);
      // Wait until the story has rendered and its play function, if any, has finished.
      await page.waitForFunction(() => {
        const phase = (window as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } })
          .__STORYBOOK_PREVIEW__?.currentRender?.phase;
        return phase === "completed" || phase === "finished" || phase === "errored";
      });
      // Leave no focus ring or hover state behind from a play function.
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await page.mouse.move(0, 0);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".sb-errordisplay")).toBeHidden();
      await expect(page).toHaveScreenshot(snapshotName(id, mode), { fullPage: true, stylePath });
    });
  }
}
