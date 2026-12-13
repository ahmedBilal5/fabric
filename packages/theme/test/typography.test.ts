import { fontFamily } from "@fabric-kit/design-tokens";
import { describe, expect, it } from "vitest";
import { createFabricTheme, theme } from "../src";

const VARIANTS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "body1",
  "body2",
  "button",
  "caption",
  "overline",
] as const;

describe("typography.fontFamily", () => {
  it("keeps Fabric's font by default", () => {
    for (const v of VARIANTS) expect(theme.typography[v].fontFamily, v).toBe(fontFamily.body);
  });

  it("applies your font to every text variant", () => {
    const t = createFabricTheme({ typography: { fontFamily: "Georgia, serif" } });
    expect(t.typography.fontFamily).toBe("Georgia, serif");
    for (const v of VARIANTS) expect(t.typography[v].fontFamily, v).toBe("Georgia, serif");
  });

  it("keeps a font you set on one variant", () => {
    const t = createFabricTheme({
      typography: { fontFamily: "Georgia, serif", h1: { fontFamily: "Impact, sans-serif" } },
    });
    expect(t.typography.h1.fontFamily).toBe("Impact, sans-serif");
    expect(t.typography.h2.fontFamily).toBe("Georgia, serif");
  });

  it("leaves the variants alone when you only change one of them", () => {
    const t = createFabricTheme({ typography: { h1: { fontFamily: "Impact, sans-serif" } } });
    expect(t.typography.h1.fontFamily).toBe("Impact, sans-serif");
    expect(t.typography.body1.fontFamily).toBe(fontFamily.body);
  });
});
