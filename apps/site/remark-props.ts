/**
 * A remark plugin for the docs MDX: fills in `<PropsTable of="FabricButton" />` with the
 * component's props, read from its types at build time (see `props.ts`).
 *
 * The first page compiled reads every component any page asks for, in one TypeScript
 * program; the rest come from the cache.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse } from "acorn";
import { type ComponentDoc, readComponentDocs } from "./props";

interface Node {
  type: string;
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Node[];
}

const TAG = /<PropsTable\s+of=["']([\w/-]+)["']/g;

function mdxFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) mdxFiles(path, out);
    else if (name.endsWith(".mdx")) out.push(path);
  }
  return out;
}

/** Every component a site docs page shows a props table for. */
export function propsTablesUsed(repoRoot: string): string[] {
  const names = new Set<string>();
  for (const file of mdxFiles(join(repoRoot, "apps/site/content/docs")))
    for (const m of readFileSync(file, "utf8").matchAll(TAG)) names.add(m[1]);
  return [...names];
}

type Reader = (names: string[]) => Map<string, ComponentDoc>;

function walk(node: Node, visit: (node: Node) => void) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

/** An MDX attribute holding a JavaScript value: `data={…}`. */
export function expressionAttribute(name: string, value: unknown) {
  const code = JSON.stringify(value);
  return {
    type: "mdxJsxAttribute",
    name,
    value: {
      type: "mdxJsxAttributeValueExpression",
      value: code,
      data: { estree: parse(`(${code})`, { ecmaVersion: "latest", sourceType: "module" }) },
    },
  };
}

export function remarkPropsTables({
  repoRoot,
  read = (names) => readComponentDocs(repoRoot, [...names, ...propsTablesUsed(repoRoot)]),
}: {
  repoRoot: string;
  /** For tests: reads component docs by name. */
  read?: Reader;
}) {
  return (tree: Node, file: { path?: string }) => {
    const tables: { node: Node; name: string }[] = [];
    walk(tree, (node) => {
      if (node.type !== "mdxJsxFlowElement" || node.name !== "PropsTable") return;
      const of = node.attributes?.find((a) => a.name === "of")?.value;
      if (typeof of !== "string")
        throw new Error(`${file.path}: <PropsTable> needs of="ComponentName" as a string`);
      tables.push({ node, name: of });
    });
    if (tables.length === 0) return;
    const docs = read(tables.map((t) => t.name));
    for (const { node, name } of tables) {
      const doc = docs.get(name);
      if (!doc) throw new Error(`${file.path}: no props found for ${name}`);
      node.attributes = [
        ...(node.attributes ?? []).filter((a) => a.name !== "of"),
        expressionAttribute("doc", doc),
      ];
    }
  };
}
