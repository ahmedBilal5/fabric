import { describe, expect, it } from "vitest";
import { buildDisplaySx } from "../src/visibility";

const show = (
  above?: Parameters<typeof buildDisplaySx>[0],
  below?: Parameters<typeof buildDisplaySx>[1],
) => buildDisplaySx(above, below, "block").display;

describe("buildDisplaySx", () => {
  it("shows from `above` up, including that breakpoint", () => {
    expect(show("md")).toEqual({
      xs: "none",
      sm: "none",
      md: "block",
      lg: "block",
      xl: "block",
      "2xl": "block",
    });
  });

  it("shows below `below`, not at it", () => {
    expect(show(undefined, "md")).toEqual({
      xs: "block",
      sm: "block",
      md: "none",
      lg: "none",
      xl: "none",
      "2xl": "none",
    });
  });

  it("treats `below` the same way in a range", () => {
    expect(show("sm", "lg")).toEqual({
      xs: "none",
      sm: "block",
      md: "block",
      lg: "none",
      xl: "none",
      "2xl": "none",
    });
  });

  it("inverts for FabricHide", () => {
    expect(buildDisplaySx("sm", "lg", "none").display).toEqual({
      xs: "block",
      sm: "none",
      md: "none",
      lg: "block",
      xl: "block",
      "2xl": "block",
    });
  });

  it("shows always with neither", () => {
    expect(show()).toBe("block");
  });
});
