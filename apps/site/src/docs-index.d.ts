/** The docs navigation, built from the repo at build time by `docs-index.ts`. */
declare module "virtual:docs-index" {
  /** The site's base URL, e.g. `/fabric/`. */
  export const base: string;
  /** Every docs page, grouped and sorted as in the sidebar. */
  export const sections: import("../docs-nav").NavSection[];
  /** Site-rendered pages by slug. */
  export const pages: Record<string, import("../docs-nav").PageMeta>;
  /** Storybook docs id → site URL, for every moved page. */
  export const redirects: Record<string, string>;
  /** Every docs id that exists, in Storybook or moved. */
  export const knownIds: ReadonlySet<string>;
}

/** Docs pages also export their headings (see `rehype-toc.ts`). */
declare module "*.mdx" {
  export const toc: import("../rehype-toc").TocItem[];
}

/** Stories that docs pages show as examples, built by `docs-index.ts`. */
declare module "virtual:examples" {
  /** Story id → its stories file and export. */
  export const stories: Record<string, [file: string, exportName: string]>;
  /** Stories file → a loader for its module. */
  export const files: Record<string, () => Promise<Record<string, unknown>>>;
}
