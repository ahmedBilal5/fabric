import { radii } from "@fabric-kit/design-tokens";
import { describe, expect, test } from "vitest";
import { createFabricTheme } from "../src";
import { radius, radiusTimes } from "../src/radius";

/** Resolves a `radius` value to pixels for a given base, as the browser would. */
function resolve(value: string, base: number): number {
  const css = value.replace(/var\(--mui-shape-borderRadius, \d+px\)/g, `${base}px`);
  const calc = css.match(/^calc\((\d+(?:\.\d+)?)px \* (\d+(?:\.\d+)?)\)$/);
  if (calc) return Number(calc[1]) * Number(calc[2]);
  const px = css.match(/^(\d+(?:\.\d+)?)px$/);
  if (px) return Number(px[1]);
  throw new Error(`Can't resolve ${value}`);
}

describe("radius", () => {
  test("matches the radii tokens at Fabric's default base", () => {
    for (const [key, value] of Object.entries(radius)) {
      expect(resolve(value, radii.md), key).toBe(radii[key as keyof typeof radii]);
    }
  });

  test("scales with the base, except none and full", () => {
    expect(resolve(radius.sm, 12)).toBe(6);
    expect(resolve(radius.md, 12)).toBe(12);
    expect(resolve(radius.lg, 12)).toBe(24);
    expect(resolve(radius["3xl"], 12)).toBe(72);
    expect(resolve(radiusTimes(1.5), 12)).toBe(18);
    expect(resolve(radius.none, 12)).toBe(0);
    expect(resolve(radius.full, 12)).toBe(radii.full);
  });

  test("the theme emits the base as the variable the scale reads", () => {
    const css = JSON.stringify(
      createFabricTheme({ shape: { borderRadius: 10 } }).generateStyleSheets(),
    );
    expect(css).toContain('"--mui-shape-borderRadius":"10px"');
    expect(JSON.stringify(createFabricTheme().generateStyleSheets())).toContain(
      `"--mui-shape-borderRadius":"${radii.md}px"`,
    );
  });
});
