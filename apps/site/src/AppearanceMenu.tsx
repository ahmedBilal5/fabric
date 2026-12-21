import { useEffect, useId, useRef, useState } from "react";
import {
  BRANDS,
  MODES,
  type Mode,
  setAppearance,
  useAppearance,
  watchAppearance,
} from "./appearance";

/**
 * The site header's appearance control: light, dark or system mode, and the sample
 * brand. It sets the landing page, the docs and every example at once, and the browser
 * keeps the choice.
 */
export function AppearanceMenu() {
  const { mode, brand } = useAppearance();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();

  // Follow changes made in another tab, and the system setting in "System" mode.
  useEffect(() => watchAppearance(), []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onFocus = (event: FocusEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <div className="appearance" ref={root}>
      <button
        ref={button}
        type="button"
        className="appearance__button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
      >
        <ModeIcon mode={mode} />
        <span className="visually-hidden">Appearance</span>
      </button>
      {open && (
        <div ref={panel} id={`${id}-panel`} className="appearance__panel">
          <fieldset>
            <legend>Mode</legend>
            {MODES.map((m) => (
              <label key={m.value}>
                <input
                  type="radio"
                  name={`${id}-mode`}
                  value={m.value}
                  checked={mode === m.value}
                  onChange={() => setAppearance({ mode: m.value })}
                />
                {m.label}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Brand</legend>
            {BRANDS.map((b) => (
              <label key={b.value}>
                <input
                  type="radio"
                  name={`${id}-brand`}
                  value={b.value}
                  checked={brand === b.value}
                  onChange={() => setAppearance({ brand: b.value })}
                />
                {b.label}
              </label>
            ))}
          </fieldset>
          <p className="appearance__note">Applies to the examples and live screens.</p>
        </div>
      )}
    </div>
  );
}

function ModeIcon({ mode }: { mode: Mode }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="appearance__icon">
      {mode === "light" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      )}
      {mode === "dark" && <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />}
      {mode === "system" && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4a8 8 0 0 1 0 16Z" className="appearance__fill" />
        </>
      )}
    </svg>
  );
}
