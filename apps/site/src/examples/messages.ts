/** Messages between a docs page and its example frames (`example.html`). Same origin only. */
import type { ThemeOptions } from "@mui/material/styles";

/** Frame → page: the frame has loaded, or its content changed height. */
export interface FrameMessage {
  type: "fabric-example:ready" | "fabric-example:height";
  height: number;
  /** The width the story renders at, in px: a phone, tablet or desktop width. */
  width?: number;
  /** A full-screen story (an app shell, a whole page). */
  fullscreen?: boolean;
}

/**
 * Page → frame: draw the story with a theme built from these `createFabricTheme` options
 * instead of the site's brand (the theme builder on the Theming page).
 */
export interface ThemeMessage {
  type: "fabric-example:theme";
  options: ThemeOptions;
}

export function isThemeMessage(data: unknown): data is ThemeMessage {
  const message = data as ThemeMessage | null;
  return message?.type === "fabric-example:theme" && typeof message.options === "object";
}

/** Storybook's viewports that stories use, in px. */
export const VIEWPORTS: Record<string, { width: number; height: number }> = {
  mobile1: { width: 320, height: 568 },
  mobile2: { width: 414, height: 896 },
  tablet: { width: 834, height: 1112 },
};

/**
 * The width a full-screen story renders at: a desktop width above MUI's `lg` breakpoint,
 * so app shells and pages show their desktop layout. The page scales the frame to fit.
 */
export const DESKTOP_WIDTH = 1280;

/** The height of a full-screen story's frame, before scaling (16:10 at the desktop width). */
export const SCREEN_HEIGHT = 800;

/** How a story's frame is sized. */
export interface FrameSize {
  /**
   * The width to render at: the story's phone or tablet viewport, or the desktop width for
   * a full-screen story or a page (`example: { width: "desktop" }`). The page's width when
   * undefined.
   */
  width?: number;
  /**
   * A fixed height for a full-screen story (`layout: "fullscreen"`), which fills the
   * frame's height: sizing that frame to its content would grow it forever. Content
   * height when undefined.
   */
  height?: number;
  /** No padding around the story. */
  fullscreen: boolean;
}

/** Sizes a story's frame from its `layout` parameter and its Storybook viewport. */
export function frameSize(
  parameters: Record<string, unknown>,
  globals: Record<string, unknown>,
): FrameSize {
  const fromGlobals = (globals.viewport as { value?: unknown } | undefined)?.value;
  const fromParameters = (parameters.viewport as { defaultViewport?: unknown } | undefined)
    ?.defaultViewport;
  const viewport = VIEWPORTS[String(fromGlobals ?? fromParameters ?? "")];
  const fullscreen = parameters.layout === "fullscreen";
  // A whole page that sizes to its content asks for the desktop width with
  // `parameters: { example: { width: "desktop" } }`.
  const desktop = (parameters.example as { width?: unknown } | undefined)?.width === "desktop";
  return {
    width: viewport?.width ?? (fullscreen || desktop ? DESKTOP_WIDTH : undefined),
    height: fullscreen ? Math.min(viewport?.height ?? SCREEN_HEIGHT, SCREEN_HEIGHT) : undefined,
    fullscreen,
  };
}

export function isFrameMessage(data: unknown): data is FrameMessage {
  const type = (data as FrameMessage | null)?.type;
  return type === "fabric-example:ready" || type === "fabric-example:height";
}
