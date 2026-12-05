/**
 * Reads a `*.stories.tsx` file at build time: its title, its stories and their ids,
 * and the code to show under each live example on a docs page.
 *
 * The example itself runs the real story (see `src/examples/frame.tsx`), so the code
 * shown is what the story renders, written the way an app would write it.
 */

import { readFileSync } from "node:fs";
import { storyNameFromExport, toId } from "storybook/internal/csf";
import ts from "typescript";

export interface StoryInfo {
  /** The export name: `AllVariants`. */
  exportName: string;
  /** Storybook's story id: `components-fabricbutton--all-variants`. */
  id: string;
  /** Display name: the story's `name`, or the export name in words. */
  name: string;
  /** Code for the example's code panel. */
  source: string;
}

export interface StoriesFile {
  title: string;
  stories: StoryInfo[];
}

type Props = Map<string, ts.Expression>;

/** The object literal an initializer holds, through `satisfies`, `as` and parentheses. */
function objectOf(node: ts.Expression | undefined): ts.ObjectLiteralExpression | undefined {
  let n = node;
  while (
    n &&
    (ts.isSatisfiesExpression(n) || ts.isAsExpression(n) || ts.isParenthesizedExpression(n))
  )
    n = n.expression;
  return n && ts.isObjectLiteralExpression(n) ? n : undefined;
}

function propsOf(obj: ts.ObjectLiteralExpression | undefined): Props {
  const out: Props = new Map();
  for (const p of obj?.properties ?? []) {
    if (ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)))
      out.set(p.name.text, p.initializer);
    else if (ts.isMethodDeclaration(p) && ts.isIdentifier(p.name))
      // `render() { … }`: keep the method as a function expression.
      out.set(
        p.name.text,
        ts.factory.createFunctionExpression(
          undefined,
          undefined,
          undefined,
          undefined,
          p.parameters,
          undefined,
          p.body ?? ts.factory.createBlock([]),
        ),
      );
    else if (ts.isShorthandPropertyAssignment(p)) out.set(p.name.text, p.name);
  }
  return out;
}

/** Removes the indent common to every non-blank line. */
export function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines
    .slice(1)
    .filter((l) => l.trim())
    .map((l) => /^ */.exec(l)?.[0].length ?? 0);
  const cut = indents.length ? Math.min(...indents) : 0;
  return [lines[0], ...lines.slice(1).map((l) => l.slice(cut))].join("\n");
}

/** The text of a node as written, re-indented to start at column 0. */
function textOf(node: ts.Node, file: ts.SourceFile): string {
  const start = node.getStart(file);
  const column = start - file.text.lastIndexOf("\n", start - 1) - 1;
  const raw = node.getText(file);
  const pad = " ".repeat(column);
  return dedent(raw.replace(new RegExp(`\n${pad}`, "g"), "\n"));
}

const isFn = (e: ts.Expression) =>
  ts.isCallExpression(e) && ts.isIdentifier(e.expression) && e.expression.text === "fn";

/** JSX attributes for story args. `fn()` handlers are left out: they only log in Storybook. */
export function jsxAttributes(args: [string, ts.Expression][], file: ts.SourceFile): string[] {
  const out: string[] = [];
  for (const [name, value] of args) {
    if (name === "children" || isFn(value)) continue;
    if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) {
      out.push(
        value.text.includes('"')
          ? `${name}={${JSON.stringify(value.text)}}`
          : `${name}="${value.text}"`,
      );
    } else if (value.kind === ts.SyntaxKind.TrueKeyword) out.push(name);
    else out.push(`${name}={${textOf(value, file)}}`);
  }
  return out;
}

/** `<Component …>children</Component>`, on one line when it fits in 80 columns. */
export function jsxElement(component: string, attrs: string[], children?: string): string {
  const open = attrs.length ? `<${component} ${attrs.join(" ")}` : `<${component}`;
  const oneLine = children === undefined ? `${open} />` : `${open}>${children}</${component}>`;
  if (oneLine.length <= 80 && !oneLine.includes("\n")) return oneLine;
  const head = attrs.length
    ? `<${component}\n${attrs.map((a) => `  ${a.replace(/\n/g, "\n  ")}`).join("\n")}\n`
    : `<${component}`;
  if (children === undefined) return `${head}/>`;
  return `${head}>\n  ${children.replace(/\n/g, "\n  ")}\n</${component}>`;
}

function childrenText(value: ts.Expression | undefined, file: ts.SourceFile): string | undefined {
  if (!value) return undefined;
  if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) return value.text;
  if (ts.isJsxElement(value) || ts.isJsxSelfClosingElement(value) || ts.isJsxFragment(value))
    return textOf(value, file);
  return `{${textOf(value, file)}}`;
}

/** The code for a story with a `render` function. */
function renderSource(
  render: ts.Expression,
  file: ts.SourceFile,
  argsAttrs: string[],
  exportName: string,
): string {
  if (!ts.isArrowFunction(render) && !ts.isFunctionExpression(render)) return textOf(render, file);
  const usesArgs = render.parameters.length > 0;
  const spreadArgs = (text: string) =>
    // `<X {...args} />` reads better with the args written out.
    text.replace(/\{\s*\.\.\.args\s*\}/g, argsAttrs.join(" "));
  const body = render.body;
  if (!ts.isBlock(body)) {
    let expr: ts.Expression = body;
    while (ts.isParenthesizedExpression(expr)) expr = expr.expression;
    const text = textOf(expr, file);
    return usesArgs ? spreadArgs(text) : text;
  }
  if (usesArgs) return textOf(render, file);
  // A render with hooks reads best as the component it is.
  const inner = dedent(body.statements.map((s) => textOf(s, file)).join("\n"));
  return `function ${exportName}() {\n  ${inner.replace(/\n/g, "\n  ")}\n}`;
}

/** Parses a stories file's source. `path` is used in error messages only. */
export function parseStories(path: string, code: string): StoriesFile {
  const file = ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let meta: Props | undefined;
  const exported: [string, Props][] = [];

  for (const stmt of file.statements) {
    if (ts.isExportAssignment(stmt) && !stmt.isExportEquals) {
      const obj = objectOf(stmt.expression);
      if (obj) meta = propsOf(obj);
      continue;
    }
    if (!ts.isVariableStatement(stmt)) continue;
    const isExport = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name)) continue;
      const obj = objectOf(decl.initializer);
      if (decl.name.text === "meta" && obj) meta = propsOf(obj);
      else if (isExport && obj) exported.push([decl.name.text, propsOf(obj)]);
    }
  }

  const title = meta?.get("title");
  if (!meta || !title || !ts.isStringLiteralLike(title))
    throw new Error(`${path}: no meta with a string title`);
  const component = meta.get("component");
  const componentName = component && ts.isIdentifier(component) ? component.text : undefined;
  const metaArgs = [...propsOf(objectOf(meta.get("args")))];

  const stories = exported.map(([exportName, props]): StoryInfo => {
    const args = new Map([...metaArgs, ...propsOf(objectOf(props.get("args")))]);
    const attrs = jsxAttributes([...args], file);
    const render = props.get("render") ?? meta?.get("render");
    let source: string;
    if (render) source = renderSource(render, file, attrs, exportName);
    else if (componentName)
      source = jsxElement(componentName, attrs, childrenText(args.get("children"), file));
    else source = "";
    const name = props.get("name");
    return {
      exportName,
      id: toId(title.text, storyNameFromExport(exportName)),
      name: name && ts.isStringLiteralLike(name) ? name.text : storyNameFromExport(exportName),
      source,
    };
  });
  // `fn()` is Storybook's logging spy; in an app it's just a handler.
  for (const story of stories) story.source = story.source.replace(/\bfn\(\)/g, "() => {}");
  return { title: title.text, stories };
}

/** Reads and parses a stories file. */
export function readStories(path: string): StoriesFile {
  return parseStories(path, readFileSync(path, "utf8"));
}
