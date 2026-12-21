import { describe, expect, it } from "vitest";
import { APPEARANCE_HEAD_SCRIPT } from "../appearance-head";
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

describe("APPEARANCE_HEAD_SCRIPT", () => {
  /** Runs the head script against a stored setting and returns what it set on <html>. */
  function runHead(stored: string | null, systemDark = false) {
    const classes = new Set<string>();
    const attributes: Record<string, string> = {};
    const documentElement = {
      classList: { add: (name: string) => classes.add(name) },
      setAttribute: (name: string, value: string) => {
        attributes[name] = value;
      },
    };
    new Function("localStorage", "matchMedia", "document", APPEARANCE_HEAD_SCRIPT)(
      { getItem: () => stored },
      () => ({ matches: systemDark }),
      { documentElement },
    );
    return { classes: [...classes], brand: attributes["data-brand"] };
  }

  it("sets the saved mode and brand", () => {
    expect(runHead('{"mode":"dark","brand":"ocean"}')).toEqual({
      classes: ["dark"],
      brand: "ocean",
    });
  });

  it("falls back to the system mode and the Fabric brand", () => {
    expect(runHead(null, true)).toEqual({ classes: ["dark"], brand: "fabric" });
    expect(runHead('{"mode":"sepia","brand":"acme"}')).toEqual({
      classes: ["light"],
      brand: "fabric",
    });
    expect(runHead("{not json")).toEqual({ classes: ["light"], brand: "fabric" });
  });
});
