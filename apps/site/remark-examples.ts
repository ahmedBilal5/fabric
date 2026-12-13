/**
 * A remark plugin for the docs MDX: turns `<Example of={ButtonStories.Default} />` into a
 * live example of that story.
 *
 * ```mdx
 * import * as ButtonStories from "../../../../packages/components/src/FabricButton/FabricButton.stories";
 *
 * <Example of={ButtonStories.Default} />
 * ```
 *
 * The stories import is removed, so the page never loads the stories: the example runs
 * them in its own frame (`example.html`). The element gets the story's `id`, `name` and
 * `file`, and its code as a child code block, highlighted like any other.
 */

import { existsSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { readStories, type StoriesFile } from "./stories";

interface Node {
  type: string;
  name?: string | null;
  value?: unknown;
  lang?: string;
  attributes?: Attribute[];
  children?: Node[];
  data?: { estree?: Program };
}

interface Attribute {
  type: string;
  name?: string;
  value?: string | { type: string; value: string; data?: unknown } | null;
}

interface Program {
  body: {
    type: string;
    source?: { value: unknown };
    specifiers?: { type: string; local: { name: string } }[];
  }[];
}

interface VFile {
  path?: string;
}

const STORIES = /\.stories(\.tsx?)?$/;

/** The file an import of a stories module points at. */
export function storiesPath(fromFile: string, specifier: string): string {
  const base = resolve(dirname(fromFile), specifier);
  const found = [base, `${base}.tsx`, `${base}.ts`].find((f) => STORIES.test(f) && existsSync(f));
  if (!found) throw new Error(`${fromFile}: can't find stories file "${specifier}"`);
  return found;
}

function walk(node: Node, visit: (node: Node, parent?: Node) => void, parent?: Node) {
  visit(node, parent);
  for (const child of node.children ?? []) walk(child, visit, node);
}

const literal = (name: string, value: string): Attribute => ({
  type: "mdxJsxAttribute",
  name,
  value,
});

/** `repoRoot` makes `file` repo-relative, the key `virtual:examples` loads it by. */
export function remarkExamples({ repoRoot }: { repoRoot: string }) {
  return (tree: Node, file: VFile) => {
    const path = file.path ?? "";
    const namespaces = new Map<string, string>();

    // 1. Find `import * as X from "….stories"` and drop it from the page.
    for (const node of [...(tree.children ?? [])]) {
      const program = node.type === "mdxjsEsm" ? node.data?.estree : undefined;
      if (!program) continue;
      program.body = program.body.filter((stmt) => {
        const source = stmt.source?.value;
        if (stmt.type !== "ImportDeclaration" || typeof source !== "string") return true;
        if (!STORIES.test(source)) return true;
        const ns = stmt.specifiers?.find((s) => s.type === "ImportNamespaceSpecifier");
        if (!ns)
          throw new Error(`${path}: import stories as a namespace: import * as X from "${source}"`);
        namespaces.set(ns.local.name, storiesPath(path, source));
        return false;
      });
      if (program.body.length === 0) node.type = "removed";
    }
    if (tree.children) tree.children = tree.children.filter((n) => n.type !== "removed");

    // 2. Fill in each <Example of={X.Story} />, and any other element that takes a story
    //    with `of` (such as <ResponsiveDemo>): it gets the story's id, name and file.
    const parsed = new Map<string, StoriesFile>();
    walk(tree, (node) => {
      if (node.type !== "mdxJsxFlowElement") return;
      const of = node.attributes?.find((a) => a.name === "of");
      const expr = typeof of?.value === "object" ? of.value?.value : undefined;
      const match = expr && /^\s*(\w+)\.(\w+)\s*$/.exec(expr);
      // Other elements only when `of` names a story: <PropsTable of="FabricButton" /> isn't one.
      if (node.name !== "Example" && !(match && namespaces.has(match[1]))) return;
      if (!match) throw new Error(`${path}: <${node.name}> needs of={Stories.Name}`);
      const [, ns, exportName] = match;
      const storiesFile = namespaces.get(ns);
      if (!storiesFile)
        throw new Error(
          `${path}: <${node.name} of={${expr}}>: "${ns}" isn't an imported stories file`,
        );
      let stories = parsed.get(storiesFile);
      if (!stories) {
        stories = readStories(storiesFile);
        parsed.set(storiesFile, stories);
      }
      const story = stories.stories.find((s) => s.exportName === exportName);
      if (!story)
        throw new Error(`${path}: ${relative(repoRoot, storiesFile)} has no story "${exportName}"`);

      node.attributes = [
        ...(node.attributes ?? []).filter((a) => a !== of),
        literal("id", story.id),
        literal("name", story.name),
        literal("file", relative(repoRoot, storiesFile).replace(/\\/g, "/")),
      ];
      if (node.name === "Example")
        node.children = story.source ? [{ type: "code", lang: "tsx", value: story.source }] : [];
    });
  };
}
