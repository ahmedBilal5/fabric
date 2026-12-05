/**
 * Loads the full-text index Pagefind builds into `dist/pagefind/` after the prerender
 * (see the site's `build` script). The dev server has no index, so search falls back to
 * page titles there.
 */

import { headingTitle, type PageHit } from "./results";

interface PagefindSubResult {
  title: string;
  url: string;
  excerpt: string;
}

interface PagefindData {
  url: string;
  excerpt: string;
  meta: { title?: string; section?: string };
  sub_results?: PagefindSubResult[];
}

interface Pagefind {
  options(options: { baseUrl?: string; excerptLength?: number }): Promise<void>;
  search(query: string): Promise<{ results: { data(): Promise<PagefindData> }[] } | null>;
}

let loading: Promise<Pagefind | null> | undefined;

/** The Pagefind runtime, or null where there's no index (the dev server). */
export function loadPagefind(base: string): Promise<Pagefind | null> {
  loading ??= import(/* @vite-ignore */ `${base}pagefind/pagefind.js`)
    .then(async (pagefind: Pagefind) => {
      await pagefind.options({ baseUrl: base, excerptLength: 18 });
      return pagefind;
    })
    .catch(() => null);
  return loading;
}

/** The best `limit` pages for a query, with the headings that matched. */
export async function searchPages(
  pagefind: Pagefind,
  query: string,
  limit = 8,
): Promise<PageHit[]> {
  const found = await pagefind.search(query);
  if (!found) return [];
  const pages = await Promise.all(found.results.slice(0, limit).map((r) => r.data()));
  return pages.map((page) => ({
    href: page.url,
    title: page.meta.title ?? page.url,
    section: page.meta.section ?? "Docs",
    excerpt: page.excerpt,
    headings: (page.sub_results ?? [])
      // The first sub-result is the page itself when it matched before any heading.
      .filter((sub) => sub.url.includes("#"))
      .map((sub) => ({ href: sub.url, title: headingTitle(sub.title), excerpt: sub.excerpt })),
  }));
}
