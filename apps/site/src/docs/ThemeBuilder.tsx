/**
 * The theme builder on the Theming page. The reader picks brand colors for light and dark
 * mode, a font and a corner radius; a story of real components previews the theme in both modes, the contrast
 * of each color is computed from the built theme, and the `createFabricTheme` call to copy is
 * printed from the same options the preview uses.
 */
import type { ThemeOptions } from "@mui/material/styles";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { isFrameMessage, type ThemeMessage } from "../examples/messages";
import {
  type BrandKey,
  type BuilderState,
  builderOptions,
  contrastChecks,
  DEFAULTS,
  FONTS,
  isHex,
  type Mode,
  RADIUS_RANGE,
  themeCode,
} from "./theme-builder";

const base = import.meta.env.BASE_URL;
const MODES: Mode[] = ["light", "dark"];
const KEYS: BrandKey[] = ["primary", "secondary"];
const title = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}`;

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** A color picker with a hex field beside it. The hex field applies once it holds a full color. */
function ColorField({ label, value, onChange }: ColorFieldProps) {
  const [text, setText] = useState(value);
  const id = useId();
  useEffect(() => setText(value), [value]);
  const invalid = !isHex(text);
  return (
    <div className="theme-builder__color">
      <input
        type="color"
        aria-label={`${label}, color picker`}
        value={value.toLowerCase()}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
      />
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        className="theme-builder__hex"
        value={text}
        spellCheck={false}
        autoComplete="off"
        maxLength={7}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onChange={(e) => {
          const next = e.target.value.trim();
          setText(next);
          if (isHex(next)) onChange(next.toUpperCase());
        }}
      />
      {invalid && (
        <span id={`${id}-error`} className="theme-builder__error">
          Enter a color like #1D5FBF.
        </span>
      )}
    </div>
  );
}

interface PreviewProps {
  id: string;
  name: string;
  mode: Mode;
  options: ThemeOptions;
}

/** The story in a frame fixed to one mode, drawn with the builder's theme. */
function Preview({ id, name, mode, options }: PreviewProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(420);
  const [ready, setReady] = useState(false);
  const latest = useRef(options);
  latest.current = options;

  useEffect(() => {
    const send = () =>
      frame.current?.contentWindow?.postMessage(
        { type: "fabric-example:theme", options: latest.current } satisfies ThemeMessage,
        window.location.origin,
      );
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !isFrameMessage(event.data)) return;
      setHeight(Math.max(event.data.height, 48));
      if (event.data.type === "fabric-example:ready") {
        setReady(true);
        send();
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (ready)
      frame.current?.contentWindow?.postMessage(
        { type: "fabric-example:theme", options } satisfies ThemeMessage,
        window.location.origin,
      );
  }, [ready, options]);

  return (
    <figure className="theme-builder__preview">
      <figcaption>{title(mode)} mode</figcaption>
      <iframe
        ref={frame}
        title={`${name}, ${mode} mode`}
        src={`${base}example.html?story=${encodeURIComponent(id)}&mode=${mode}&theme=custom`}
        loading="lazy"
        style={{ height }}
      />
    </figure>
  );
}

export interface ThemeBuilderProps {
  /** Story id of the preview, filled in from `of={Stories.Name}` by `remark-examples.ts`. */
  id: string;
  /** Story name, for the frames' titles. */
  name: string;
}

/** Choose brand colors, a font and a corner radius, preview them, check their contrast and copy the theme. */
export function ThemeBuilder({ id, name }: ThemeBuilderProps) {
  const [state, setState] = useState<BuilderState>(DEFAULTS);
  const [copied, setCopied] = useState("");
  const fontId = useId();
  const radiusId = useId();
  const options = useMemo(() => builderOptions(state), [state]);
  const code = useMemo(() => themeCode(options), [options]);
  const checks = useMemo(() => contrastChecks(options), [options]);

  const setColor = (key: BrandKey, mode: Mode, value: string) =>
    setState((s) => ({
      ...s,
      colors: { ...s.colors, [key]: { ...s.colors[key], [mode]: value } },
    }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("Theme code copied.");
    } catch {
      setCopied("Couldn't copy. Select the code and copy it instead.");
    }
  };

  return (
    <div className="theme-builder" data-pagefind-ignore>
      <div className="theme-builder__controls">
        {KEYS.map((key) => (
          <fieldset key={key}>
            <legend>{title(key)} color</legend>
            {MODES.map((mode) => (
              <ColorField
                key={mode}
                label={`${title(key)}, ${mode} mode`}
                value={state.colors[key][mode]}
                onChange={(value) => setColor(key, mode, value)}
              />
            ))}
          </fieldset>
        ))}
        <div className="theme-builder__font">
          <label htmlFor={fontId}>Font</label>
          <select
            id={fontId}
            value={state.font}
            onChange={(e) => setState((s) => ({ ...s, font: e.target.value }))}
          >
            {FONTS.map((f) => (
              <option key={f.key} value={f.key}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div className="theme-builder__font">
          <label htmlFor={radiusId}>Corner radius</label>
          <div className="theme-builder__radius">
            <input
              id={radiusId}
              type="range"
              min={RADIUS_RANGE.min}
              max={RADIUS_RANGE.max}
              step={1}
              value={state.radius}
              aria-valuetext={`${state.radius} pixels`}
              onChange={(e) => setState((s) => ({ ...s, radius: Number(e.target.value) }))}
            />
            <output htmlFor={radiusId}>{state.radius}px</output>
          </div>
        </div>
        <button type="button" className="theme-builder__reset" onClick={() => setState(DEFAULTS)}>
          Reset to Fabric's theme
        </button>
      </div>

      <h3>Contrast</h3>
      <div className="prose__table">
        <table>
          <thead>
            <tr>
              <th scope="col">Check</th>
              <th scope="col">Light</th>
              <th scope="col">Dark</th>
            </tr>
          </thead>
          <tbody>
            {KEYS.flatMap((key) =>
              (["label", "text"] as const).map((kind) => {
                const row = MODES.map((mode) =>
                  checks.find((c) => c.key === key && c.mode === mode && c.kind === kind),
                );
                return (
                  <tr key={`${key}-${kind}`}>
                    <th scope="row" style={{ fontWeight: 400, whiteSpace: "normal" }}>
                      {kind === "label"
                        ? `${title(key)} button label`
                        : `${title(key)} as text on the page`}
                    </th>
                    {row.map((check, i) =>
                      check ? (
                        <td key={MODES[i]}>
                          {check.ratio.toFixed(1)}:1{" "}
                          {check.ratio >= check.needs ? "✓" : `(below ${check.needs}:1)`}
                        </td>
                      ) : null,
                    )}
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </div>

      <h3>Preview</h3>
      <div className="theme-builder__previews">
        {MODES.map((mode) => (
          <Preview key={mode} id={id} name={name} mode={mode} options={options} />
        ))}
      </div>

      <h3>Your theme</h3>
      <div className="code">
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: lets keyboard users scroll long lines */}
        <pre tabIndex={0}>
          <code>{code}</code>
        </pre>
        <button type="button" className="code__copy theme-builder__copy" onClick={copy}>
          Copy
          <span className="visually-hidden"> theme code</span>
        </button>
      </div>
      <p role="status" className="theme-builder__status">
        {copied}
      </p>
    </div>
  );
}
