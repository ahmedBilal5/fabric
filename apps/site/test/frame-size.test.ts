import { describe, expect, it } from "vitest";
import { DESKTOP_WIDTH, frameSize, SCREEN_HEIGHT } from "../src/examples/messages";

describe("frameSize", () => {
  it("fits an ordinary story to its content, full width", () => {
    expect(frameSize({ layout: "padded" }, {})).toEqual({
      width: undefined,
      height: undefined,
      fullscreen: false,
    });
  });

  it("draws a full-screen story at a desktop width and a fixed height", () => {
    expect(frameSize({ layout: "fullscreen" }, {})).toEqual({
      width: DESKTOP_WIDTH,
      height: SCREEN_HEIGHT,
      fullscreen: true,
    });
  });

  it("draws a page at a desktop width when it asks, still sized to its content", () => {
    expect(frameSize({ layout: "padded", example: { width: "desktop" } }, {})).toEqual({
      width: DESKTOP_WIDTH,
      height: undefined,
      fullscreen: false,
    });
    expect(
      frameSize({ example: { width: "desktop" }, viewport: { defaultViewport: "mobile1" } }, {})
        .width,
    ).toBe(320);
  });

  it("keeps a full-screen story's phone or tablet width", () => {
    expect(frameSize({ layout: "fullscreen" }, { viewport: { value: "mobile1" } }).width).toBe(320);
    expect(frameSize({ layout: "fullscreen" }, { viewport: { value: "tablet" } }).width).toBe(834);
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
    expect(frameSize({ layout: "fullscreen" }, { viewport: { value: "tablet" } }).height).toBe(
      SCREEN_HEIGHT,
    );
  });
});
