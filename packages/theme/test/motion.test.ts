import { describe, expect, it } from "vitest";
import { createFabricTheme, theme } from "../src";

describe("motion", () => {
  it("follows the system's reduced-motion setting", () => {
    expect(theme.motion.reducedMotion).toBe("system");
    expect(createFabricTheme().motion.reducedMotion).toBe("system");
  });

  it("can be overridden", () => {
    expect(createFabricTheme({ motion: { reducedMotion: "never" } }).motion.reducedMotion).toBe(
      "never",
    );
  });
});
