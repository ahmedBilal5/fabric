import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { BRAND_PALETTES, DEFAULT_BRAND } from "../../../../.storybook/brand-palettes";
import { isFrameMessage, type Scheme, type ThemeMessage } from "../examples/messages";

const base = import.meta.env.BASE_URL;
const BRANDS = Object.entries(BRAND_PALETTES).map(([value, { title }]) => ({ value, title }));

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
 * the example's styles leak), a scheme and brand switch, its code, and a link to the
 * story in Storybook for controls, viewports and the accessibility panel.
 */
export function Example({ id, name, height, children }: ExampleProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const reserved = Number(height) || 120;
  const [frameHeight, setFrameHeight] = useState(reserved);
  const [frameWidth, setFrameWidth] = useState<number | undefined>(undefined);
  const [scheme, setScheme] = useState<Scheme>("light");
  const [brand, setBrand] = useState<string>(DEFAULT_BRAND);
  const theme = useRef({ scheme, brand });

  // Sends the current scheme and brand to the frame. Stable, so the listener below
  // is added once; it reads the latest theme from the ref.
  const send = useCallback(() => {
    const message: ThemeMessage = { type: "fabric-example:theme", ...theme.current };
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !isFrameMessage(event.data)) return;
      if (event.data.type === "fabric-example:ready") send();
      setFrameHeight(Math.max(event.data.height, 48));
      setFrameWidth(event.data.width);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [send]);

  useEffect(() => {
    theme.current = { scheme, brand };
    send();
  }, [scheme, brand, send]);

  const dark = scheme === "dark";
  return (
    <figure className="example">
      <div className="example__bar" data-pagefind-ignore>
        <button
          type="button"
          className="example__control"
          aria-pressed={dark}
          onClick={() => setScheme(dark ? "light" : "dark")}
        >
          Dark
          <span className="visually-hidden"> mode for the {name} example</span>
        </button>
        <label className="example__control example__brand">
          <span className="visually-hidden">Theme for the {name} example</span>
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            {BRANDS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.title}
              </option>
            ))}
          </select>
        </label>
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
