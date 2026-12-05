/** Messages between a docs page and its example frames (`example.html`). Same origin only. */

export type Scheme = "light" | "dark";

/** Page → frame: the scheme and brand to show. */
export interface ThemeMessage {
  type: "fabric-example:theme";
  scheme: Scheme;
  brand: string;
}

/** Frame → page: the frame is ready for a theme, or its content changed height. */
export interface FrameMessage {
  type: "fabric-example:ready" | "fabric-example:height";
  height: number;
  /** The frame's width in px, for a story shown at a phone or tablet size. */
  width?: number;
}

/** Storybook's viewports that stories use, in px. */
export const VIEWPORTS: Record<string, { width: number; height: number }> = {
  mobile1: { width: 320, height: 568 },
  mobile2: { width: 414, height: 896 },
  tablet: { width: 834, height: 1112 },
};

/** The tallest a full-screen story's frame gets, so a whole app fits on the page. */
export const SCREEN_HEIGHT = 640;

/** How a story's frame is sized. */
export interface FrameSize {
  /** A phone or tablet width from the story's viewport; full width when undefined. */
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
  return {
    width: viewport?.width,
    height: fullscreen ? Math.min(viewport?.height ?? SCREEN_HEIGHT, SCREEN_HEIGHT) : undefined,
    fullscreen,
  };
}

export function isThemeMessage(data: unknown): data is ThemeMessage {
  return (data as ThemeMessage | null)?.type === "fabric-example:theme";
}

export function isFrameMessage(data: unknown): data is FrameMessage {
  const type = (data as FrameMessage | null)?.type;
  return type === "fabric-example:ready" || type === "fabric-example:height";
}
