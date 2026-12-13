import { describe, expect, it } from "vitest";
import { parseAppearance, resolveScheme } from "../src/appearance";

describe("parseAppearance", () => {
  it("defaults to system mode and the Fabric brand", () => {
    expect(parseAppearance(null)).toEqual({ mode: "system", brand: "fabric" });
  });

  it("reads a saved setting", () => {
    expect(parseAppearance('{"mode":"dark","brand":"ocean"}')).toEqual({
      mode: "dark",
      brand: "ocean",
    });
  });

  it("replaces unknown values and broken JSON with the defaults", () => {
    expect(parseAppearance('{"mode":"sepia","brand":"acme"}')).toEqual({
      mode: "system",
      brand: "fabric",
    });
    expect(parseAppearance("{not json")).toEqual({ mode: "system", brand: "fabric" });
  });
});

describe("resolveScheme", () => {
  it("follows the system only in system mode", () => {
    expect(resolveScheme("system", true)).toBe("dark");
    expect(resolveScheme("system", false)).toBe("light");
    expect(resolveScheme("light", true)).toBe("light");
    expect(resolveScheme("dark", false)).toBe("dark");
  });
});
