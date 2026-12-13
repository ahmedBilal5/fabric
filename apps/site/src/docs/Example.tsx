import { type ReactNode, useEffect, useRef, useState } from "react";
import { isFrameMessage } from "../examples/messages";

const base = import.meta.env.BASE_URL;

export interface ExampleProps {
  /** Story id, filled in from `of` by `remark-examples.ts`. */
  id: string;
  /** Story name, for the frame's title. */
  name: string;
  /** Height to keep before the example loads, in pixels (default 120). */
  height?: number | string;
  /** The story's code, as a highlighted code block. */
  children?: ReactNode;
}

/**
 * A live example on a docs page: the story in its own frame (so neither the page's nor
 * the example's styles leak), its code, and a link to the story in Storybook for
 * controls, viewports and the accessibility panel. The frame shows the mode and brand
 * chosen in the site header.
 */
export function Example({ id, name, height, children }: ExampleProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reserved = Number(height) || 120;
  const [frameHeight, setFrameHeight] = useState(reserved);
  // The width the story renders at (phone, tablet or desktop), and whether it is a whole
  // screen. Both come from the frame once it loads.
  const [renderWidth, setRenderWidth] = useState<number | undefined>(undefined);
  const [fullscreen, setFullscreen] = useState(false);
  const [available, setAvailable] = useState<number | undefined>(undefined);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !isFrameMessage(event.data)) return;
      setFrameHeight(Math.max(event.data.height, 48));
      setRenderWidth(event.data.width);
      setFullscreen(Boolean(event.data.fullscreen));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // A story wider than the column (a desktop screen, a tablet) is drawn at its own width
  // and scaled down to fit, so it keeps that width's layout.
  const scale = renderWidth && available && renderWidth > available ? available / renderWidth : 1;
  const src = `${base}example.html?story=${encodeURIComponent(id)}`;

  return (
    <figure className="example">
      <div className="example__bar" data-pagefind-ignore>
        {fullscreen && (
          <a className="example__link" href={src}>
            Open full size
            <span className="visually-hidden">: {name}</span>
          </a>
        )}
        <a className="example__link" href={`${base}storybook/?path=/story/${id}`}>
          Open in Storybook
          <span className="visually-hidden">: {name}</span>
        </a>
      </div>
      <div ref={stage} className="example__stage" style={{ height: frameHeight * scale }}>
        <iframe
          ref={frame}
          className={`example__frame${renderWidth ? " example__frame--sized" : ""}`}
          title={`Example: ${name}`}
          src={src}
          loading="lazy"
          style={{
            height: frameHeight,
            width: renderWidth,
            transform: scale < 1 ? `scale(${scale})` : undefined,
          }}
        />
      </div>
      {children && (
        <details className="example__code">
          <summary data-pagefind-ignore>Show code</summary>
          {children}
        </details>
      )}
    </figure>
  );
}
