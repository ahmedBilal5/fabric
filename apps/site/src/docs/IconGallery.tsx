/**
 * The icon gallery on the Icons page: every icon in `@fabric-kit/icons`, grouped by category,
 * with search by name. Choosing an icon copies its import line.
 *
 * Keyboard: Tab reaches the search field, then the grid as one stop. In the grid, the arrow
 * keys move between icons, Home and End go to the first and last icon, and Enter or Space
 * copies the import.
 */
import { fabricIconLoaders } from "@fabric-kit/icons/fabric-icon-loaders";
import { fabricIconCategories } from "@fabric-kit/icons/fabric-icons";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import {
  type ComponentType,
  type KeyboardEvent,
  type RefObject,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

type IconComponent = ComponentType<SvgIconProps>;

const CATEGORIES = Object.entries(fabricIconCategories) as [string, readonly string[]][];
const TOTAL = CATEGORIES.reduce((n, [, names]) => n + names.length, 0);

/** The import line copied for an icon. Every name has a matching `@fabric-kit/icons/<Name>` path. */
export const importLine = (name: string) => `import ${name} from "@fabric-kit/icons/${name}";`;

/** Lowercase letters and digits only, so "add call", "add_call" and "AddCall" all match. */
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** "1 icon matches.", "74 icons match." or "No icons match." */
const matchText = (n: number) =>
  n === 0
    ? "No icons match."
    : n === 1
      ? "1 icon matches."
      : `${n.toLocaleString("en-US")} icons match.`;

/** True once the element has come within 800px of the viewport. */
function useNearViewport(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "800px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, near]);
  return near;
}

interface CategoryProps {
  category: string;
  names: readonly string[];
  /** The name that holds the grid's one Tab stop. */
  tabStop: string | undefined;
  onCopy: (name: string) => void;
  onFocusIcon: (name: string) => void;
}

/** One category. Its icons load when it nears the viewport. */
function Category({ category, names, tabStop, onCopy, onFocusIcon }: CategoryProps) {
  const ref = useRef<HTMLElement>(null);
  const near = useNearViewport(ref);
  const [icons, setIcons] = useState<Record<string, IconComponent> | null>(null);
  const headingId = useId();

  useEffect(() => {
    if (near && !icons) {
      fabricIconLoaders[category]().then((module) =>
        setIcons(module as Record<string, IconComponent>),
      );
    }
  }, [near, icons, category]);

  return (
    <section ref={ref} className="icons__category" aria-labelledby={headingId}>
      <h3 id={headingId}>
        {category} <span className="icons__count">{names.length}</span>
      </h3>
      <ul className="icons__grid" style={icons ? undefined : { minBlockSize: 96 }}>
        {icons &&
          names.map((name) => {
            const Icon = icons[name];
            return (
              <li key={name} className="icons__item">
                <button
                  type="button"
                  className="icons__tile"
                  data-icon={name}
                  tabIndex={name === tabStop ? 0 : -1}
                  title={name}
                  onClick={() => onCopy(name)}
                  onFocus={() => onFocusIcon(name)}
                >
                  <Icon aria-hidden />
                  <span className="icons__name">{name}</span>
                </button>
              </li>
            );
          })}
      </ul>
    </section>
  );
}

/** The next icon button from `from` in the direction of `key`, by position on screen. */
function nextTile(buttons: HTMLButtonElement[], from: HTMLButtonElement, key: string) {
  const i = buttons.indexOf(from);
  if (key === "ArrowRight") return buttons[i + 1];
  if (key === "ArrowLeft") return buttons[i - 1];
  if (key === "Home") return buttons[0];
  if (key === "End") return buttons[buttons.length - 1];
  // Up and Down: the nearest row above or below, then the closest icon in it.
  const a = from.getBoundingClientRect();
  const down = key === "ArrowDown";
  const candidates = buttons
    .map((b) => ({ b, r: b.getBoundingClientRect() }))
    .filter(({ r }) => (down ? r.top > a.top + a.height / 2 : r.top < a.top - a.height / 2));
  if (candidates.length === 0) return undefined;
  const rowTop = down
    ? Math.min(...candidates.map(({ r }) => r.top))
    : Math.max(...candidates.map(({ r }) => r.top));
  const row = candidates.filter(({ r }) => Math.abs(r.top - rowTop) < a.height / 2);
  row.sort((x, y) => Math.abs(x.r.left - a.left) - Math.abs(y.r.left - a.left));
  return row[0]?.b;
}

const KEYS = new Set(["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"]);

/** The searchable icon gallery. */
export function IconGallery() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState<string>();
  const [message, setMessage] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const helpId = useId();
  const q = normalize(query);

  const groups = useMemo(
    () =>
      CATEGORIES.map(
        ([category, names]) => [category, names.filter((n) => normalize(n).includes(q))] as const,
      ).filter(([, names]) => names.length > 0),
    [q],
  );
  const matches = groups.reduce((n, [, names]) => n + names.length, 0);
  const shown = groups.flatMap(([, names]) => names);
  // One Tab stop: the icon focused last if it's still shown, else the first one.
  const tabStop = focused && shown.includes(focused) ? focused : shown[0];

  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(importLine(name));
      setMessage(`Copied: ${importLine(name)}`);
    } catch {
      setMessage(`Couldn't copy. The import is: ${importLine(name)}`);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const from = event.target;
    if (!KEYS.has(event.key) || !(from instanceof HTMLButtonElement) || !grid.current) return;
    const buttons = [...grid.current.querySelectorAll<HTMLButtonElement>("button[data-icon]")];
    const to = nextTile(buttons, from, event.key);
    event.preventDefault();
    to?.focus();
  };

  return (
    <div className="icons" data-pagefind-ignore>
      <label htmlFor={searchId} className="icons__label">
        Search icons
      </label>
      <input
        id={searchId}
        type="search"
        className="icons__search"
        placeholder={`Search ${TOTAL.toLocaleString("en-US")} icons by name`}
        autoComplete="off"
        spellCheck={false}
        aria-describedby={helpId}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setMessage("");
        }}
      />
      <p id={helpId} className="icons__help">
        Choose an icon to copy its import. In the grid, the arrow keys move between icons, and Home
        and End go to the first and last.
      </p>
      <p role="status" className="icons__status">
        {q ? matchText(matches) : ""} {message}
      </p>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: handles arrow keys for the buttons inside */}
      <div ref={grid} onKeyDown={onKeyDown}>
        {groups.map(([category, names]) => (
          <Category
            key={category}
            category={category}
            names={names}
            tabStop={tabStop}
            onCopy={copy}
            onFocusIcon={setFocused}
          />
        ))}
      </div>
    </div>
  );
}
