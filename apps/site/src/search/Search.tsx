import { sections } from "virtual:docs-index";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { loadPagefind, searchPages } from "./pagefind";
import { groupResults, type PageHit, type ResultItem, titleEntries, titleMatches } from "./results";

const base = import.meta.env.BASE_URL;
const TITLES = titleEntries(sections);

/** True while the user is typing somewhere, so `/` types a slash instead of opening search. */
function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

/**
 * Docs search: a button in the site header that opens a search dialog, also opened with
 * `/` and Ctrl/Cmd+K anywhere on the site. Searches the full text of every page the site
 * renders (Pagefind, built locally) and the names of every docs page, including the
 * ones still in Storybook. Results are grouped by section, with the headings that
 * matched.
 */
export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const [query, setQuery] = useState("");
  const [pages, setPages] = useState<PageHit[]>([]);
  const [fullText, setFullText] = useState<boolean | undefined>(undefined);
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);

  const open = useCallback(() => {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    input.current?.select();
    loadPagefind(base).then((p) => setFullText(p !== null));
  }, []);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
      if (k || (e.key === "/" && !isTyping(e.target) && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Full-text search, debounced; the latest query wins.
  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setPages([]);
      return;
    }
    let current = true;
    const timer = setTimeout(async () => {
      const pagefind = await loadPagefind(base);
      const hits = pagefind ? await searchPages(pagefind, q) : [];
      if (current) setPages(hits);
    }, 120);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query]);

  const groups = useMemo(
    () => (query.trim() ? groupResults(pages, titleMatches(query, TITLES)) : []),
    [pages, query],
  );
  const items = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const optionId = (i: number) => `${id}-option-${i}`;

  // Keep the active option in range and in view.
  const current = Math.min(active, Math.max(items.length - 1, 0));
  useEffect(() => {
    document.getElementById(optionId(current))?.scrollIntoView({ block: "nearest" });
  });

  const go = (item: ResultItem | undefined) => {
    if (item) window.location.href = item.href;
  };

  let index = -1;
  return (
    <>
      <button
        type="button"
        className="finder__button"
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="/ Control+K Meta+K"
      >
        <span>Search the docs</span>
        <span className="finder__key" aria-hidden="true">
          {mac ? "⌘K" : "Ctrl K"}
        </span>
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the click closes on the backdrop; Escape closes the dialog natively */}
      <dialog
        ref={dialog}
        className="search"
        aria-label="Search the docs"
        onClick={(e) => {
          // A click on the backdrop lands on the dialog itself.
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="search__box">
          <input
            ref={input}
            className="search__input"
            type="search"
            placeholder="Search components, guides and APIs"
            aria-label="Search the docs"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded={items.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={items.length ? optionId(current) : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive(Math.min(current + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive(Math.max(current - 1, 0));
              } else if (e.key === "Home" && items.length) {
                e.preventDefault();
                setActive(0);
              } else if (e.key === "End" && items.length) {
                e.preventDefault();
                setActive(items.length - 1);
              } else if (e.key === "Escape") {
                // A search field clears itself on Escape instead of closing the dialog.
                e.preventDefault();
                dialog.current?.close();
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(items[current]);
              }
            }}
          />
          <button type="button" className="search__close" onClick={() => dialog.current?.close()}>
            Close<span className="visually-hidden"> search</span>
          </button>
        </div>
        <div id={`${id}-list`} role="listbox" aria-label="Results" className="search__results">
          {groups.map((group, g) => (
            // biome-ignore lint/a11y/useSemanticElements: an ARIA group inside a listbox, not a form fieldset
            <div key={group.section} role="group" aria-labelledby={`${id}-group-${g}`}>
              <div id={`${id}-group-${g}`} className="search__section" role="presentation">
                {group.section}
              </div>
              {group.items.map((item) => {
                index += 1;
                const i = index;
                return (
                  <a
                    key={item.href}
                    id={optionId(i)}
                    href={item.href}
                    role="option"
                    aria-selected={i === current}
                    tabIndex={-1}
                    className={`search__option search__option--${item.kind}`}
                    onMouseMove={() => setActive(i)}
                  >
                    <span className="search__title">
                      {item.title}
                      {item.kind === "storybook" && (
                        <span className="search__where"> · in Storybook</span>
                      )}
                    </span>
                    {item.excerpt && (
                      <span
                        className="search__excerpt"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml: Pagefind's excerpt is escaped text with <mark> around matches, from our own pages
                        dangerouslySetInnerHTML={{ __html: item.excerpt }}
                      />
                    )}
                  </a>
                );
              })}
            </div>
          ))}
        </div>
        <p className="search__status" role="status">
          {!query.trim()
            ? ""
            : items.length === 0
              ? `No results for “${query.trim()}”`
              : `${items.length} result${items.length === 1 ? "" : "s"}`}
        </p>
        <p className="search__foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close
          </span>
          {fullText === false && <span>Full-text results appear in the built site.</span>}
        </p>
      </dialog>
    </>
  );
}
