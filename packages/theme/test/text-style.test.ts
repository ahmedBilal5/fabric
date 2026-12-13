import { textVariant } from "@fabric-kit/design-tokens";
import { describe, expect, it } from "vitest";
import { createFabricTheme, textVariantStyle, theme } from "../src";

describe("textVariantStyle", () => {
  it("matches the token with Fabric's own theme", () => {
    expect(textVariantStyle(theme, "bodyMd")).toEqual(textVariant.bodyMd);
    expect(textVariantStyle(theme, "headingSm")).toEqual(textVariant.headingSm);
  });

  it("takes the theme's body and heading fonts", () => {
    const t = createFabricTheme({
      typography: { fontFamily: "Georgia, serif", h6: { fontFamily: "Impact, sans-serif" } },
    });
    expect(textVariantStyle(t, "bodyMd").fontFamily).toBe("Georgia, serif");
    expect(textVariantStyle(t, "uiLg").fontFamily).toBe("Georgia, serif");
    expect(textVariantStyle(t, "headingSm").fontFamily).toBe("Impact, sans-serif");
    expect(textVariantStyle(t, "pageTitleLg").fontFamily).toBe("Impact, sans-serif");
    expect(textVariantStyle(t, "displayLg").fontFamily).toBe("Impact, sans-serif");
    expect(textVariantStyle(t, "bodyMd").fontSize).toBe(textVariant.bodyMd.fontSize);
  });
});
