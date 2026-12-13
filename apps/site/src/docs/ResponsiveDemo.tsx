/**
 * The resizable frame on the Responsive design page. A story renders in a frame set to the
 * chosen width, so its media queries see that width, and the frame is scaled down to fit the
 * column. The breakpoints are read from the theme.
 */
import { theme } from "@fabric-kit/theme";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { isFrameMessage } from "../examples/messages";

const base = import.meta.env.BASE_URL;
const MIN = 320;
const MAX = 2100;
const STEP = 10;

const VALUES: Record<string, number> = theme.breakpoints.values;
/** The theme's breakpoints, smallest first. */
const BREAKPOINTS = Object.entries(VALUES).sort(([, a], [, b]) => a - b);

/** The breakpoint a width falls in. */
function breakpointAt(width: number) {
  let current = BREAKPOINTS[0][0];
  for (const [name, value] of BREAKPOINTS) if (width >= value) current = name;
  return current;
}

/** Where a width sits along the slider, as a percentage. */
const position = (width: number) => `${((Math.max(width, MIN) - MIN) / (MAX - MIN)) * 100}%`;

export interface ResponsiveDemoProps {
  /** Story id, filled in from `of={Stories.Name}` by `remark-examples.ts`. */
  id: string;
  /** Story name, for the frame's title. */
  name: string;
  /** The width to start at, in px. */
  initialWidth?: number;
}

/** A story in a frame the reader resizes with a slider, with the theme's breakpoints marked. */
export function ResponsiveDemo({ id, name, initialWidth = 1000 }: ResponsiveDemoProps) {
  const [width, setWidth] = useState(initialWidth);
  const [height, setHeight] = useState(240);
  const [available, setAvailable] = useState<number>();
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const current = breakpointAt(width);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !isFrameMessage(event.data)) return;
      setHeight(Math.max(event.data.height, 48));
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

  const scale = available && width > available ? available / width : 1;
  const frameStyle: CSSProperties = {
    width,
    height,
    transform: scale < 1 ? `scale(${scale})` : undefined,
  };

  return (
    <figure className="resize-demo">
      <div className="resize-demo__controls" data-pagefind-ignore>
        <label htmlFor={sliderId} className="resize-demo__label">
          Frame width: <strong>{width}px</strong>, breakpoint <strong>{current}</strong>
        </label>
        <div className="resize-demo__track">
          <input
            id={sliderId}
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={width}
            aria-valuetext={`${width} pixels, breakpoint ${current}`}
            onChange={(e) => setWidth(Number(e.target.value))}
          />
          <div className="resize-demo__ticks" aria-hidden="true">
            {BREAKPOINTS.map(([name, value]) => (
              <span key={name} style={{ insetInlineStart: position(value) }}>
                {name}
                <br />
                {value}
              </span>
            ))}
          </div>
        </div>
        <fieldset className="resize-demo__jumps">
          <legend className="visually-hidden">Go to a breakpoint</legend>
          {BREAKPOINTS.map(([name, value]) => {
            const to = Math.max(value, MIN);
            return (
              <button
                key={name}
                type="button"
                aria-current={current === name ? "true" : undefined}
                onClick={() => setWidth(to)}
              >
                {name} <span className="resize-demo__px">{to}px</span>
              </button>
            );
          })}
        </fieldset>
      </div>
      <div
        ref={stage}
        className="resize-demo__stage"
        style={{
          width: available ? Math.min(width, available) : undefined,
          height: height * scale,
        }}
      >
        <iframe
          ref={frame}
          className="resize-demo__frame"
          title={`Example: ${name}`}
          src={`${base}example.html?story=${encodeURIComponent(id)}`}
          loading="lazy"
          style={frameStyle}
        />
      </div>
      {scale < 1 && (
        <figcaption className="resize-demo__caption">
          Drawn at {width}px and scaled to {Math.round(scale * 100)}% to fit.
        </figcaption>
      )}
    </figure>
  );
}
