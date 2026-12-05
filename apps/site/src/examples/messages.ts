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
}

export function isThemeMessage(data: unknown): data is ThemeMessage {
  return (data as ThemeMessage | null)?.type === "fabric-example:theme";
}

export function isFrameMessage(data: unknown): data is FrameMessage {
  const type = (data as FrameMessage | null)?.type;
  return type === "fabric-example:ready" || type === "fabric-example:height";
}
