/**
 * Props tables for the docs, read from each component's TypeScript types and JSDoc at
 * build time (react-docgen-typescript), so the docs can't drift from the code.
 *
 * A component's own props are listed in full. Props it inherits from an MUI component
 * are listed by name only, with a link to MUI's docs; standard HTML attributes are
 * left out.
 */

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { withCompilerOptions } from "react-docgen-typescript";
import ts from "typescript";

/** One row of a props table. */
export interface PropRow {
  name: string;
  type: string;
  default?: string;
  required: boolean;
  /** JSDoc, as Markdown. */
  description: string;
}

/** Props a component takes from an MUI component, by name. */
export interface InheritedProps {
  /** `Button`, `ButtonBase`, `DatePicker`. */
  from: string;
  /** MUI's API page for it. */
  href: string;
  names: string[];
}

export interface ComponentDoc {
  name: string;
  /** Repo-relative source file. */
  file: string;
  props: PropRow[];
  inherited: InheritedProps[];
}

/** The parts of react-docgen-typescript's output this file reads. */
export interface DocgenProp {
  name: string;
  required: boolean;
  description: string;
  type: { name: string; raw?: string; value?: { value: string }[] };
  defaultValue?: { value: unknown } | null;
  parent?: { fileName: string; name: string };
  declarations?: { fileName: string; name: string }[];
}

export interface DocgenComponent {
  displayName: string;
  /** The file react-docgen-typescript read it from. */
  filePath?: string;
  props: Record<string, DocgenProp>;
}

/** MUI packages and where their API docs live. */
const MUI_DOCS: Record<string, string> = {
  "@mui/material": "https://mui.com/material-ui/api/",
  "@mui/lab": "https://mui.com/material-ui/api/",
  "@mui/x-date-pickers": "https://mui.com/x/api/date-pickers/",
  "@mui/x-data-grid": "https://mui.com/x/api/data-grid/",
  "@mui/x-charts": "https://mui.com/x/api/charts/",
  "@mui/x-tree-view": "https://mui.com/x/api/tree-view/",
};

/** Folders in MUI's packages that hold typing helpers, not components. */
const NOT_COMPONENTS = new Set(["OverridableComponent"]);

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/** Where a prop is declared: Fabric's own code, an MUI component, or something else. */
export function propOrigin(
  prop: DocgenProp,
): { kind: "own" } | { kind: "mui"; from: string; href: string } | { kind: "other" } {
  const file = (prop.parent ?? prop.declarations?.[0])?.fileName.replace(/\\/g, "/");
  if (!file) return { kind: "other" };
  if (!file.includes("/node_modules/")) return { kind: "own" };
  const match = /\/node_modules\/(@mui\/[^/]+)\/([A-Z]\w*)\//.exec(file);
  const base = match && MUI_DOCS[match[1]];
  // `className` and `style` come from MUI's typing helpers, not from a component.
  if (!match || !base || NOT_COMPONENTS.has(match[2])) return { kind: "other" };
  return { kind: "mui", from: match[2], href: `${base}${kebab(match[2])}/` };
}

/** A prop's type as people write it: a short union is spelled out, an alias kept. */
export function typeText(type: DocgenProp["type"]): string {
  if (type.name === "enum" && type.value?.length) {
    const values = type.value.map((v) => v.value);
    if (values.length <= 8) return values.join(" | ");
    return type.raw ?? values.join(" | ");
  }
  return type.name;
}

/** A default value as code. `type` tells a string default from an identifier. */
export function defaultText(value: unknown, type: string): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const text = String(value).trim();
  // MUI writes string defaults in single quotes; show them as TypeScript would.
  if (/^'.*'$/.test(text)) return `"${text.slice(1, -1)}"`;
  // A default read from code (`shape = "standard"`) arrives without its quotes.
  if (type.includes(`"${text}"`)) return `"${text}"`;
  return text;
}

/** Turns react-docgen-typescript's output for one component into a props table. */
export function toComponentDoc(doc: DocgenComponent, file: string): ComponentDoc {
  const props: PropRow[] = [];
  const inherited = new Map<string, InheritedProps>();
  for (const prop of Object.values(doc.props)) {
    const origin = propOrigin(prop);
    if (origin.kind === "own") {
      const type = typeText(prop.type);
      props.push({
        name: prop.name,
        type,
        default: defaultText(prop.defaultValue?.value, type),
        required: prop.required,
        description: prop.description.trim(),
      });
    } else if (origin.kind === "mui") {
      const group = inherited.get(origin.from) ?? {
        from: origin.from,
        href: origin.href,
        names: [],
      };
      group.names.push(prop.name);
      inherited.set(origin.from, group);
    }
  }
  props.sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name));
  const groups = [...inherited.values()].sort((a, b) => b.names.length - a.names.length);
  for (const g of groups) g.names.sort((a, b) => a.localeCompare(b));
  return { name: doc.displayName, file, props, inherited: groups };
}

// ---------------------------------------------------------------------------
// Finding and parsing components

/** Every package source file (not stories or tests), from git: walking /mnt/c is slow. */
let sources: string[] | undefined;
function packageFiles(repoRoot: string): string[] {
  sources ??= execFileSync("git", ["ls-files", "-z", "--", "packages"], { cwd: repoRoot })
    .toString()
    .split("\0")
    .filter((f) => /\/src\/.*\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f))
    .map((f) => join(repoRoot, f).replace(/\\/g, "/"));
  return sources;
}

/**
 * Splits a props-table name into its package folder and component. Two packages can
 * export the same name (`FabricGrid` is in components and primitives), so a page can
 * say which one it means: `primitives/FabricGrid`.
 */
export function splitComponentName(qualified: string): { pkg?: string; name: string } {
  const at = qualified.lastIndexOf("/");
  return at < 0
    ? { name: qualified }
    : { pkg: qualified.slice(0, at), name: qualified.slice(at + 1) };
}

/** The file that declares an exported component, e.g. `FabricButton` or `primitives/FabricGrid`. */
export function findComponent(repoRoot: string, qualified: string): string {
  const { pkg, name } = splitComponentName(qualified);
  const declares = new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`);
  const inPackage = (file: string) => !pkg || file.includes(`/packages/${pkg}/src/`);
  // Components live in a folder or file named after them; look there first.
  const files = packageFiles(repoRoot)
    .filter(inPackage)
    .sort((a, b) => Number(b.includes(`/${name}`)) - Number(a.includes(`/${name}`)));
  const found = files.find((file) => declares.test(readFileSync(file, "utf8")));
  if (!found)
    throw new Error(
      `<PropsTable of="${qualified}">: no package exports a component called ${qualified}`,
    );
  return found;
}

/** The package's `src` folder a file belongs to. */
function srcRoot(file: string): string {
  return file.slice(0, file.lastIndexOf("/src/") + "/src/".length);
}

/** Changes when the component's package sources or the installed dependencies change. */
function cacheKey(repoRoot: string, file: string): string {
  const hash = createHash("sha256");
  hash.update(readFileSync(join(repoRoot, "pnpm-lock.yaml")));
  hash.update(String(CACHE_VERSION));
  const root = srcRoot(file);
  for (const f of packageFiles(repoRoot).filter((f) => f.startsWith(root)))
    hash.update(f).update(readFileSync(f));
  return hash.digest("hex");
}

/** Bump when the shape of a cached {@link ComponentDoc} changes. */
const CACHE_VERSION = 2;

const COMPILER_OPTIONS: ts.CompilerOptions = {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  esModuleInterop: true,
  skipLibCheck: true,
  strict: true,
  noEmit: true,
  types: [],
};

/**
 * Reads the props of several components in one TypeScript program (building one is
 * most of the cost). Results are cached in `node_modules/.cache/fabric-props`.
 */
export function readComponentDocs(repoRoot: string, names: string[]): Map<string, ComponentDoc> {
  const cacheDir = join(repoRoot, "apps/site/node_modules/.cache/fabric-props");
  const out = new Map<string, ComponentDoc>();
  const todo: { name: string; file: string; key: string }[] = [];
  for (const name of new Set(names)) {
    const file = findComponent(repoRoot, name);
    const key = cacheKey(repoRoot, file);
    const cached = join(cacheDir, `${name.replace(/\//g, "__")}.json`);
    if (existsSync(cached)) {
      const entry = JSON.parse(readFileSync(cached, "utf8")) as { key: string; doc: ComponentDoc };
      if (entry.key === key) {
        out.set(name, entry.doc);
        continue;
      }
    }
    todo.push({ name, file, key });
  }
  if (todo.length === 0) return out;

  const parser = withCompilerOptions(COMPILER_OPTIONS, {
    savePropValueAsString: true,
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
  });
  const parsed = parser.parse([
    ...new Set(todo.map((t) => t.file)),
  ]) as unknown as DocgenComponent[];
  mkdirSync(cacheDir, { recursive: true });
  for (const { name, file, key } of todo) {
    const component = splitComponentName(name).name;
    // Match the file too: two packages can declare the same name.
    const found =
      parsed.find((d) => d.displayName === component && d.filePath?.replace(/\\/g, "/") === file) ??
      parsed.find((d) => d.displayName === component);
    if (!found) throw new Error(`<PropsTable of="${name}">: can't read the props of ${name}`);
    const doc = toComponentDoc(found, relative(repoRoot, file).replace(/\\/g, "/"));
    writeFileSync(
      join(cacheDir, `${name.replace(/\//g, "__")}.json`),
      JSON.stringify({ key, doc }),
    );
    out.set(name, doc);
  }
  return out;
}
