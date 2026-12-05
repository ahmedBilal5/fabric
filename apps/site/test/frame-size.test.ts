import { describe, expect, it } from "vitest";
import { frameSize, SCREEN_HEIGHT } from "../src/examples/messages";

describe("frameSize", () => {
  it("fits an ordinary story to its content, full width", () => {
    expect(frameSize({ layout: "padded" }, {})).toEqual({
      width: undefined,
      height: undefined,
      fullscreen: false,
    });
  });

  it("gives a full-screen story a fixed height", () => {
    expect(frameSize({ layout: "fullscreen" }, {})).toEqual({
      width: undefined,
      height: SCREEN_HEIGHT,
      fullscreen: true,
    });
  });

  it("uses the story's phone width, from globals or parameters", () => {
    expect(frameSize({}, { viewport: { value: "mobile1", isRotated: false } }).width).toBe(320);
    expect(frameSize({ viewport: { defaultViewport: "mobile2" } }, {}).width).toBe(414);
    expect(frameSize({}, { viewport: { value: "unknown" } }).width).toBeUndefined();
  });

  it("caps a full-screen phone story's height", () => {
    expect(frameSize({ layout: "fullscreen" }, { viewport: { value: "mobile1" } }).height).toBe(
      568,
    );
    expect(frameSize({ layout: "fullscreen" }, { viewport: { value: "mobile2" } }).height).toBe(
      SCREEN_HEIGHT,
    );
  });
});
