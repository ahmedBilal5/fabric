import { fileURLToPath } from "node:url";
import mdx from "@mdx-js/rollup";
import rehypeShiki from "@shikijs/rehype";
import react from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { createCssVariablesTheme } from "shiki";
import { defineConfig } from "vite";
import { APPEARANCE_HEAD_SCRIPT } from "./appearance-head";
import { docsIndex } from "./docs-index";
import { rehypeToc } from "./rehype-toc";
import { remarkExamples } from "./remark-examples";
import { remarkPropsTables } from "./remark-props";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const siteRoot = fileURLToPath(new URL(".", import.meta.url)).replace(/\\/g, "/");

// Code colours are CSS variables (set in styles/docs.css), so they follow the site's tokens.
const codeTheme = createCssVariablesTheme({ name: "fabric", variablePrefix: "--code-" });

/** React and MUI in long-lived chunks; the live screens are split by `React.lazy`. */
const CHUNKS: [name: string, test: RegExp][] = [
  ["react", /node_modules\/(react|react-dom|scheduler)\//],
  [
    "mui",
    /node_modules\/(@mui\/(material|system|utils|styled-engine)|@emotion|@popperjs|@babel\/runtime)\//,
  ],
  ["mui-x", /node_modules\/(@mui\/x-internals|@base-ui\/utils|reselect|use-sync-external-store)\//],
  ["charts", /node_modules\/(@mui\/x-charts|@mui\/x-charts-vendor|d3-[a-z-]+)\//],
  ["data-grid", /node_modules\/@mui\/x-data-grid\//],
];

function vendorChunk(id: string) {
  return CHUNKS.find(([, test]) => test.test(id))?.[0];
}

// Served from GitHub Pages at https://ahmedbilal5.github.io/fabric/: the landing page at
// the root, the docs under docs/, and Storybook under storybook/ (added by the Pages build).
export default defineConfig({
  base: process.env.SITE_BASE ?? "/fabric/",
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          remarkGfm,
          [remarkExamples, { repoRoot }],
          [remarkPropsTables, { repoRoot }],
        ],
        rehypePlugins: [
          rehypeToc,
          [
            rehypeShiki,
            {
              theme: codeTheme,
              langs: ["tsx", "ts", "jsx", "js", "json", "bash", "css", "html", "diff", "mdx"],
            },
          ],
        ],
      }),
    },
    react({ include: /\.(mdx|tsx?|jsx?)$/ }),
    docsIndex(repoRoot),
    {
      // Every page and example frame sets light or dark before it paints.
      name: "fabric-appearance-head",
      transformIndexHtml: () => [
        { tag: "script", children: APPEARANCE_HEAD_SCRIPT, injectTo: "head-prepend" },
      ],
    },
    {
      // Stories import their test helpers; the example frame only needs `fn`, and
      // `play` functions never run there. Storybook's own modules keep the real one.
      name: "fabric-stories-test-helpers",
      enforce: "pre",
      resolveId(source, importer) {
        if (source === "storybook/test" && importer && /\.stories\.tsx?$/.test(importer))
          return fileURLToPath(new URL("src/examples/storybook-test.ts", import.meta.url));
      },
    },
    {
      // Stories (and the package code they import) use Fabric packages their own package
      // may not depend on: Storybook finds them with aliases. Resolve every Fabric import
      // from outside the site as the site would, so it builds and the example frame
      // shares one copy of each package (one theme, one set of contexts).
      name: "fabric-packages-from-site",
      enforce: "pre",
      resolveId(source, importer) {
        if (!source.startsWith("@fabric-kit/") || !importer) return;
        const file = importer.replace(/\\/g, "/");
        if (!file.startsWith(repoRoot.replace(/\\/g, "/")) || file.startsWith(siteRoot)) return;
        return this.resolve(source, `${siteRoot}index.html`, { skipSelf: true });
      },
    },
  ],
  build: {
    outDir: "dist",
    rollupOptions: {
      // 404.html is what GitHub Pages serves for a missing path. docs.html is the
      // template the prerender fills in for every docs page. example.html is the frame
      // a docs page shows each live example in.
      input: {
        main: fileURLToPath(new URL("index.html", import.meta.url)),
        docs: fileURLToPath(new URL("docs.html", import.meta.url)),
        example: fileURLToPath(new URL("example.html", import.meta.url)),
        notFound: fileURLToPath(new URL("404.html", import.meta.url)),
      },
      output: { manualChunks: vendorChunk },
    },
  },
});
