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
  const reserved = Number(height) || 120;
  const [frameHeight, setFrameHeight] = useState(reserved);
  const [frameWidth, setFrameWidth] = useState<number | undefined>(undefined);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !isFrameMessage(event.data)) return;
      setFrameHeight(Math.max(event.data.height, 48));
      setFrameWidth(event.data.width);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <figure className="example">
      <div className="example__bar" data-pagefind-ignore>
        <a className="example__storybook" href={`${base}storybook/?path=/story/${id}`}>
          Open in Storybook
          <span className="visually-hidden">: {name}</span>
        </a>
      </div>
      <iframe
        ref={frame}
        className={`example__frame${frameWidth ? " example__frame--device" : ""}`}
        title={`Example: ${name}`}
        src={`${base}example.html?story=${encodeURIComponent(id)}`}
        loading="lazy"
        // A story shown at a phone or tablet size gets a frame that wide, so its
        // breakpoints apply.
        style={{
          height: frameHeight,
          width: frameWidth ? `min(100%, ${frameWidth}px)` : undefined,
        }}
      />
      {children && (
        <details className="example__code">
          <summary data-pagefind-ignore>Show code</summary>
          {children}
        </details>
      )}
    </figure>
  );
}
