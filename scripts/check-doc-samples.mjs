// Compiles the TypeScript code samples in the docs (apps/site/content/docs)
// against the built packages, so a sample with a missing import, a renamed
// export or a wrong prop fails CI instead of reaching readers.
//
// Fences:
//   ```tsx            A complete sample. It must import every Fabric export it
//                     uses. Names from React, MUI, React Hook Form and Zod are
//                     imported for it, and anything else it doesn't define
//                     (the app's own `rows`, `save`, `<App />`) is typed `any`.
//   ```tsx snippet    A few lines out of a larger file. Fabric exports are
//                     imported for it too.
//   ```tsx nocheck    Not compiled: a fragment that isn't valid code on its
//                     own, such as a list of props. Keep these rare.
//
// Run `pnpm build` first: samples compile against the packages' type
// declarations in dist/.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";

const repoRoot = resolve(import.meta.dirname, "..");
const docsRoot = join(repoRoot, "apps/site/content/docs");
// Virtual files live under the site, so imports resolve through its node_modules.
const virtualRoot = join(repoRoot, "apps/site/__doc-samples__");

// Where names a sample uses without importing are looked up, in order.
const FABRIC_MODULES = [
  "@fabric-kit/primitives",
  "@fabric-kit/components",
  "@fabric-kit/theme",
  "@fabric-kit/design-tokens",
  "@fabric-kit/hooks",
  "@fabric-kit/forms",
  "@fabric-kit/datagrid",
  "@fabric-kit/date-picker",
  "@fabric-kit/tree-view",
  "@fabric-kit/charts",
  "@fabric-kit/layout",
  "@fabric-kit/global-search",
  "@fabric-kit/chatbot",
  "@fabric-kit/versioning",
  "@fabric-kit/canvas-builder",
  "@fabric-kit/patterns",
];
const OTHER_MODULES = [
  "react",
  "@mui/material",
  "@mui/material/styles",
  "@mui/x-data-grid",
  "@mui/x-date-pickers",
  "@mui/x-charts",
  "react-hook-form",
  "zod",
];

// "Cannot find name", "Cannot find namespace" and "No value exists in scope for
// the shorthand property".
const CANNOT_FIND_NAME = new Set([2304, 2503, 2552, 2582, 2583, 2584, 2591, 2592, 2593, 18004]);

// Lower-case names are only imported for a sample when they look like
// something you import. Others (`rows`, `labels`, `tab`) are the app's own.
const importableLowerCase = (name) =>
  /^(use|create|format|get)[A-Z]/.test(name) || name === "z" || name === "emptySelection";

// Browser globals a sample may use on purpose. Any other global it reaches,
// such as `open`, `name` or `status`, is really the app's own variable.
const REAL_GLOBALS = new Set([
  "document",
  "window",
  "fetch",
  "console",
  "navigator",
  "location",
  "setTimeout",
  "clearTimeout",
  "setInterval",
  "clearInterval",
  "requestAnimationFrame",
  "encodeURIComponent",
  "decodeURIComponent",
  "structuredClone",
  "localStorage",
  "sessionStorage",
  "crypto",
  "queueMicrotask",
  "alert",
  "confirm",
]);

// Packages a sample may import that the site doesn't install (routers, Next.js
// helpers) are typed `any`, but Fabric and MUI imports must resolve.
const MUST_RESOLVE =
  /^(@fabric-kit\/|@mui\/(material|lab|icons-material|x-data-grid|x-date-pickers|x-charts|x-tree-view)(\/|$))/;

if (!existsSync(join(repoRoot, "packages/components/dist/index.d.ts"))) {
  console.error("check-doc-samples: the packages aren't built. Run pnpm build first.");
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Collect the samples.

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith(".mdx")) out.push(path);
  }
  return out;
}

const samples = [];
for (const file of walk(docsRoot).sort()) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const open = /^```(tsx|ts)(?:\s+(.*))?$/.exec(lines[i]);
    if (!open) continue;
    const start = i + 1;
    let end = start;
    while (end < lines.length && !lines[end].startsWith("```")) end++;
    const meta = new Set((open[2] ?? "").trim().split(/\s+/).filter(Boolean));
    samples.push({
      file,
      lang: open[1],
      firstLine: start + 1, // 1-based line of the sample's first line
      code: lines.slice(start, end),
      snippet: meta.has("snippet"),
      skip: meta.has("nocheck"),
    });
    i = end;
  }
}

// ---------------------------------------------------------------------------
// Turn a sample into a module. Every change keeps the line count, so errors map
// back to the MDX line.

function toModule(sample) {
  const lines = sample.code.map((line, i, all) => {
    if (/^\s*…\s*$/.test(line)) {
      // A line that is only "…": more children after a closed tag, otherwise
      // more props.
      const previous = all.slice(0, i).findLast((l) => l.trim() !== "") ?? "";
      return line.replace("…", />\s*$/.test(previous) ? "{__sample_any}" : "{...__sample_any}");
    }
    return line
      .replace(/\{\s*…\s*\}/g, "{__sample_any}")
      .replace(/,\s*…/g, "")
      .replace(/\s…(\s*\/?>)/g, " {...__sample_any}$1")
      .replace(/…/g, "__sample_any");
  });
  if (sample.lang !== "tsx") return lines;

  // Top-level JSX (lines starting with `<` in column 0) is an expression on its
  // own; wrap each run of it in a fragment so adjacent elements parse.
  const continuesJsx = (line) => /^([<{)}>]|\/>)/.test(line);
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("<")) continue;
    let last = i;
    for (let j = i + 1; j < lines.length; j++) {
      if (lines[j].trim() === "" || /^\s/.test(lines[j])) continue;
      if (!continuesJsx(lines[j])) break;
      last = j;
    }
    // Indented lines after the last column-0 JSX line still belong to it.
    while (last + 1 < lines.length && /^\s+\S/.test(lines[last + 1])) last++;
    lines[i] = `void (<>${lines[i]}`;
    lines[last] = `${lines[last]}</>);`;
    i = last;
  }
  return lines;
}

// ---------------------------------------------------------------------------
// Compile.

const options = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  lib: ["lib.es2023.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
  strict: true,
  noImplicitAny: false, // samples don't annotate every callback parameter
  skipLibCheck: true,
  noEmit: true,
  types: [],
  allowUnreachableCode: true,
};

// One host for every pass, caching what it reads from disk: on a slow file
// system, re-reading the packages' declarations each pass takes minutes.
const AMBIENT = join(virtualRoot, "ambient.d.ts");
let files = new Map([[AMBIENT, 'declare module "*";\n']]);
const host = ts.createCompilerHost(options);
const cache = new Map();
const memo = (fn) => (f) => {
  const key = `${fn.name}:${f}`;
  if (!cache.has(key)) cache.set(key, fn(f));
  return cache.get(key);
};
const diskFileExists = memo(host.fileExists.bind(host));
const diskReadFile = memo(host.readFile.bind(host));
const diskDirectoryExists = memo(host.directoryExists.bind(host));
const diskSourceFiles = new Map();
const getDiskSourceFile = host.getSourceFile.bind(host);
host.fileExists = (f) => files.has(f) || diskFileExists(f);
host.readFile = (f) => files.get(f) ?? diskReadFile(f);
host.directoryExists = (d) => d.startsWith(virtualRoot) || diskDirectoryExists(d);
host.getSourceFile = (f, lang, ...rest) => {
  if (files.has(f))
    return ts.createSourceFile(
      f,
      files.get(f),
      lang,
      true,
      f.endsWith(".d.ts") ? ts.ScriptKind.TS : ts.ScriptKind.TSX,
    );
  if (!diskSourceFiles.has(f)) diskSourceFiles.set(f, getDiskSourceFile(f, lang, ...rest));
  return diskSourceFiles.get(f);
};
let previousProgram;
function compile(virtualFiles) {
  files = new Map([[AMBIENT, files.get(AMBIENT)], ...virtualFiles]);
  previousProgram = ts.createProgram([...files.keys()], options, host, previousProgram);
  return previousProgram;
}

// What each module exports, for imports the samples leave out.
const allModules = [...FABRIC_MODULES, ...OTHER_MODULES];
const probe = join(virtualRoot, "exports.tsx");
const probeProgram = compile(
  new Map([[probe, allModules.map((m, i) => `import * as m${i} from "${m}";`).join("\n")]]),
);
const checker = probeProgram.getTypeChecker();
const exportsOf = new Map();
for (const statement of probeProgram.getSourceFile(probe).statements) {
  const module = statement.moduleSpecifier.text;
  const symbol = checker.getSymbolAtLocation(statement.moduleSpecifier);
  if (!symbol) {
    console.error(`check-doc-samples: can't resolve ${module} from apps/site.`);
    process.exit(1);
  }
  exportsOf.set(module, new Set(checker.getExportsOfModule(symbol).map((s) => s.name)));
}
const mui = OTHER_MODULES.filter((m) => m.startsWith("@mui/") && m !== "@mui/icons-material");
// A Fabric export that isn't a plain MUI re-export.
const fabricModuleFor = (name) =>
  mui.some((m) => exportsOf.get(m).has(name))
    ? undefined
    : FABRIC_MODULES.find((m) => exportsOf.get(m).has(name));
const anyModuleFor = (name) =>
  /^[A-Z]/.test(name) || importableLowerCase(name)
    ? allModules.find((m) => exportsOf.get(m).has(name))
    : undefined;

const checked = samples.filter((s) => !s.skip);
const units = checked.map((sample, i) => ({
  sample,
  path: join(virtualRoot, `sample-${i}.tsx`),
  body: toModule(sample),
  complete: !sample.snippet,
  imports: new Map(), // module -> names
  declared: new Set(),
  problems: [],
}));

const source = (unit) => {
  const tail = [];
  for (const [module, names] of unit.imports)
    tail.push(`import { ${[...names].join(", ")} } from "${module}";`);
  for (const name of unit.declared) tail.push(`declare const ${name}: any; type ${name} = any;`);
  tail.push("declare const __sample_any: any;", "export {};");
  // Added lines go at the end, so line numbers still match the sample.
  return `${unit.body.join("\n")}\n${tail.join("\n")}\n`;
};

const location = (unit, diagnostic) => {
  const { line } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
  const mdxLine = unit.sample.firstLine + Math.min(line, unit.sample.code.length - 1);
  return `${relative(repoRoot, unit.sample.file)}:${mdxLine}`;
};

let diagnosticsByFile;
for (let pass = 0; pass < 4; pass++) {
  const program = compile(new Map(units.map((u) => [u.path, source(u)])));
  diagnosticsByFile = new Map(units.map((u) => [u.path, []]));
  for (const d of ts.getPreEmitDiagnostics(program)) {
    if (d.file && diagnosticsByFile.has(d.file.fileName))
      diagnosticsByFile.get(d.file.fileName).push(d);
  }
  let added = false;
  const typeChecker = program.getTypeChecker();
  for (const unit of units) {
    const visit = (node) => {
      if (
        ts.isIdentifier(node) &&
        !unit.declared.has(node.text) &&
        /^[a-z]/.test(node.text) &&
        !REAL_GLOBALS.has(node.text)
      ) {
        const decls = typeChecker.getSymbolAtLocation(node)?.declarations ?? [];
        const global =
          decls.length > 0 &&
          decls.every(
            (d) =>
              (ts.isVariableDeclaration(d) || ts.isFunctionDeclaration(d)) &&
              program.isSourceFileDefaultLibrary(d.getSourceFile()),
          );
        if (global) {
          unit.declared.add(node.text);
          added = true;
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(program.getSourceFile(unit.path));
    for (const d of diagnosticsByFile.get(unit.path)) {
      if (!CANNOT_FIND_NAME.has(d.code)) continue;
      const name = /'([^']+)'/.exec(ts.flattenDiagnosticMessageText(d.messageText, "\n"))?.[1];
      if (!name || unit.declared.has(name)) continue;
      const fabric =
        /^[A-Z]/.test(name) || importableLowerCase(name) ? fabricModuleFor(name) : undefined;
      if (fabric && unit.complete) {
        const where = location(unit, d);
        const message = `${where}: uses ${name} without importing it from ${fabric}. Add the import, or mark the fence \`tsx snippet\` if the sample is a few lines out of a larger file.`;
        if (!unit.problems.includes(message)) unit.problems.push(message);
        unit.declared.add(name);
      } else {
        const module = fabric ?? anyModuleFor(name);
        if (module) {
          if (!unit.imports.has(module)) unit.imports.set(module, new Set());
          unit.imports.get(module).add(name);
        } else unit.declared.add(name);
      }
      added = true;
    }
  }
  if (!added) break;
}

const problems = [];
const finalProgram = previousProgram;
for (const unit of units) {
  problems.push(...unit.problems);
  const file = finalProgram.getSourceFile(unit.path);
  for (const statement of file.statements) {
    if (!ts.isImportDeclaration(statement) || statement.getStart() >= unit.body.join("\n").length)
      continue;
    const specifier = statement.moduleSpecifier.text;
    if (!MUST_RESOLVE.test(specifier)) continue;
    const { resolvedModule } = ts.resolveModuleName(specifier, unit.path, options, host);
    if (!resolvedModule) {
      const { line } = file.getLineAndCharacterOfPosition(statement.getStart());
      problems.push(
        `${relative(repoRoot, unit.sample.file)}:${unit.sample.firstLine + line}: can't resolve "${specifier}".`,
      );
    }
  }
  for (const d of diagnosticsByFile.get(unit.path)) {
    if (CANNOT_FIND_NAME.has(d.code)) continue;
    const message = ts.flattenDiagnosticMessageText(d.messageText, "\n  ");
    problems.push(`${location(unit, d)}: TS${d.code}: ${message}`);
  }
}

if (problems.length) {
  console.error(
    `Docs code samples that don't compile (see scripts/check-doc-samples.mjs):\n\n${problems.join("\n\n")}`,
  );
  console.error(
    `\n${problems.length} problem(s) in ${new Set(problems.map((p) => p.split(":")[0])).size} page(s).`,
  );
  process.exit(1);
}
const skipped = samples.length - checked.length;
console.log(
  `check-doc-samples: ${checked.length} samples compile${skipped ? ` (${skipped} marked nocheck)` : ""}.`,
);
