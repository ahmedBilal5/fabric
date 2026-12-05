/**
 * Docs search results, as pure functions so they can be unit tested.
 *
 * Two sources are merged:
 * - **Full text:** Pagefind's index of every page the site renders, with the headings
 *   that matched.
 * - **Titles:** every docs page by name, including the ones still in Storybook, which
 *   the full-text index can't see until they move.
 */

import type { NavSection } from "../../docs-nav";

/** A page found in the full-text index. */
export interface PageHit {
  href: string;
  title: string;
  section: string;
  /** Pagefind's excerpt: escaped text with `<mark>` around the matches. */
  excerpt: string;
  /** Headings on the page whose sections matched. */
  headings: { href: string; title: string; excerpt: string }[];
}

export interface TitleEntry {
  label: string;
  /** Full Storybook-style title, also searched. */
  title: string;
  href: string;
  /** False for pages still in Storybook. */
  local: boolean;
  section: string;
}

export interface ResultItem {
  href: string;
  title: string;
  excerpt?: string;
  /** `heading` items sit under the page they belong to. */
  kind: "page" | "heading" | "storybook";
}

export interface ResultGroup {
  section: string;
  items: ResultItem[];
}

/**
 * A heading as Pagefind reports it, without the "#" link each docs heading ends with
 * (Pagefind reads a heading's whole text, including that link's hidden label).
 */
export function headingTitle(text: string): string {
  return text
    .replace(/#?\s*Link to this section\s*$/, "")
    .replace(/#\s*$/, "")
    .trim();
}

export function titleEntries(sections: NavSection[]): TitleEntry[] {
  return sections.flatMap((s) =>
    s.items.map((item) => ({
      label: item.label,
      title: item.title,
      href: item.href,
      local: item.local,
      section: s.title,
    })),
  );
}

/** Pages whose name matches: names that start with the query first. */
export function titleMatches(query: string, entries: TitleEntry[], limit = 8): TitleEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rank = (e: TitleEntry) => {
    const name = e.label.toLowerCase();
    if (name.startsWith(q) || `fabric${name}`.startsWith(q)) return 0;
    if (name.includes(q)) return 1;
    return e.title.toLowerCase().includes(q) ? 2 : -1;
  };
  return entries
    .map((entry) => ({ entry, rank: rank(entry) }))
    .filter((r) => r.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((r) => r.entry);
}

/**
 * Groups results by docs section, in order of the best match in each. A page found by
 * its title comes before full-text matches, which usually only mention it; a page found
 * both ways is listed once, with its matching headings.
 */
export function groupResults(
  pages: PageHit[],
  titles: TitleEntry[],
  maxHeadings = 3,
): ResultGroup[] {
  const groups = new Map<string, ResultItem[]>();
  const add = (section: string, items: ResultItem[]) => {
    const list = groups.get(section) ?? [];
    list.push(...items);
    groups.set(section, list);
  };
  const byHref = new Map(pages.map((p) => [p.href, p]));
  const pageItems = (page: PageHit): ResultItem[] => [
    { href: page.href, title: page.title, excerpt: page.excerpt, kind: "page" },
    ...page.headings
      .slice(0, maxHeadings)
      .map(
        (h): ResultItem => ({ href: h.href, title: h.title, excerpt: h.excerpt, kind: "heading" }),
      ),
  ];
  const shown = new Set<string>();
  for (const entry of titles) {
    shown.add(entry.href);
    const page = byHref.get(entry.href);
    if (page) add(entry.section, pageItems(page));
    else
      add(entry.section, [
        { href: entry.href, title: entry.label, kind: entry.local ? "page" : "storybook" },
      ]);
  }
  for (const page of pages) {
    if (shown.has(page.href)) continue;
    shown.add(page.href);
    add(page.section, pageItems(page));
  }
  return [...groups].map(([section, items]) => ({ section, items }));
}
