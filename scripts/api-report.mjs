// Writes the public API of each published package to api/<package>.md: every
// export of every entry point, with its kind, read from the built type
// declarations. The files are checked in, so a change to the public API shows
// in the pull request's diff.
//
//   node scripts/api-report.mjs          update the files (pnpm api:update)
//   node scripts/api-report.mjs --check  fail if a file is out of date (CI)
//
// Run it after `pnpm build`.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve, sep } from "node:path";

const require = createRequire(join(process.cwd(), "apps/site/package.json"));
const ts = require("typescript");

const root = process.cwd();
const check = process.argv.includes("--check");
const outDir = join(root, "api");

// Published packages: every package.json under packages/ that isn't private.
function findPackages(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "node_modules" || entry.name === "template")
      continue;
    const path = join(dir, entry.name);
    const manifest = join(path, "package.json");
    if (existsSync(manifest)) {
      const pkg = JSON.parse(readFileSync(manifest, "utf8"));
      if (!pkg.private) found.push({ dir: path, pkg });
    } else {
      findPackages(path, found);
    }
  }
  return found;
}

// Entry points from the package's "exports" map: [subpath, types file].
function entryPoints({ dir, pkg }) {
  const entries = [];
  for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
    const types = target?.import?.types ?? target?.types;
    if (typeof types === "string") entries.push([subpath, resolve(dir, types)]);
  }
  return entries;
}

const packages = findPackages(join(root, "packages")).sort((a, b) =>
  a.pkg.name.localeCompare(b.pkg.name),
);
const files = [];
for (const p of packages) {
  p.entries = entryPoints(p);
  for (const [, file] of p.entries) {
    if (!existsSync(file)) {
      console.error(`api-report: ${relative(root, file)} doesn't exist. Run pnpm build first.`);
      process.exit(1);
    }
    files.push(file);
  }
}

const program = ts.createProgram(files, {
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  jsx: ts.JsxEmit.ReactJSX,
  skipLibCheck: true,
  noEmit: true,
  types: [],
});
const checker = program.getTypeChecker();

// The package a declaration file belongs to: the nearest package.json's name.
const ownerCache = new Map();
function ownerOf(file) {
  let dir = dirname(file);
  const seen = [];
  while (dir !== dirname(dir)) {
    if (ownerCache.has(dir)) break;
    seen.push(dir);
    const manifest = join(dir, "package.json");
    if (existsSync(manifest)) {
      const name = JSON.parse(readFileSync(manifest, "utf8")).name;
      if (name) {
        ownerCache.set(dir, name);
        break;
      }
    }
    dir = dirname(dir);
  }
  const name = ownerCache.get(dir) ?? "?";
  for (const d of seen) ownerCache.set(d, name);
  return name;
}

// Where a re-export comes from: the first step of its alias chain that names an
// export of another package, e.g. `export { Box as FabricBox } from
// "@mui/material"`. A name that only borrows another package's default export
// for its type (each icon is typed as MUI's SvgIcon) isn't a re-export.
function reExportOrigin(exported, packageName) {
  // `export * from "pkg"` hands back the other package's own symbol.
  const ownFile = exported.declarations?.[0]?.getSourceFile().fileName;
  const ownOwner = ownFile ? ownerOf(resolve(ownFile)) : packageName;
  if (ownOwner !== packageName) return { owner: ownOwner, name: exported.name };
  let current = exported;
  while (current.flags & ts.SymbolFlags.Alias) {
    const next = checker.getImmediateAliasedSymbol(current);
    if (!next) return null;
    const file = (next.declarations?.[0] ?? next.valueDeclaration)?.getSourceFile().fileName;
    const owner = file ? ownerOf(resolve(file)) : packageName;
    if (owner !== packageName) {
      return next.escapedName === "default" ? null : { owner, name: next.name };
    }
    current = next;
  }
  return null;
}

function kindOf(symbol) {
  const f = symbol.flags;
  const kinds = [];
  if (f & ts.SymbolFlags.Class) kinds.push("class");
  else if (f & ts.SymbolFlags.Function) kinds.push("function");
  else if (f & ts.SymbolFlags.Enum) kinds.push("enum");
  else if (f & ts.SymbolFlags.Variable) kinds.push("const");
  if (f & ts.SymbolFlags.Interface) kinds.push("interface");
  if (f & ts.SymbolFlags.TypeAlias) kinds.push("type");
  if (f & ts.SymbolFlags.Module && !kinds.length) kinds.push("namespace");
  return kinds.join(", ") || "unknown";
}

function report({ pkg, entries }) {
  const lines = [
    `# ${pkg.name}`,
    "",
    "The public API: every export of every entry point, read from the built type declarations.",
    "Generated by `pnpm api:update`; don't edit it by hand.",
  ];
  for (const [subpath, file] of entries) {
    const source = program.getSourceFile(file);
    const moduleSymbol = source && checker.getSymbolAtLocation(source);
    const name = subpath === "." ? pkg.name : `${pkg.name}/${subpath.slice(2)}`;
    lines.push("", `## ${name}`, "");
    if (!moduleSymbol) {
      lines.push("(no exports)");
      continue;
    }
    const rows = checker.getExportsOfModule(moduleSymbol).map((exported) => {
      const target =
        exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
      const origin = reExportOrigin(exported, pkg.name);
      const from = origin ? ` (from ${origin.owner})` : "";
      const alias = origin && origin.name !== exported.name ? ` = ${origin.name}` : "";
      return `- ${exported.name}: ${kindOf(target)}${from}${alias}`;
    });
    rows.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    lines.push(...(rows.length ? rows : ["(no exports)"]));
  }
  return `${lines.join("\n")}\n`;
}

mkdirSync(outDir, { recursive: true });
const stale = [];
const expected = new Set();
for (const p of packages) {
  if (!p.entries.length) continue;
  const fileName = `${p.pkg.name.replace(/^@[^/]+\//, "")}.md`;
  expected.add(fileName);
  const path = join(outDir, fileName);
  const text = report(p);
  const current = existsSync(path) ? readFileSync(path, "utf8") : null;
  if (current === text) continue;
  if (check) stale.push(`api${sep}${fileName}`);
  else writeFileSync(path, text);
}
for (const name of readdirSync(outDir)) {
  if (name.endsWith(".md") && !expected.has(name)) stale.push(`api${sep}${name} (no such package)`);
}

if (check && stale.length) {
  console.error(
    `The public API changed, and these files don't match the build:\n  ${stale.join("\n  ")}\n` +
      "Run `pnpm build && pnpm api:update`, check the diff, and commit the files.",
  );
  process.exit(1);
}
console.log(
  check
    ? `api-report: ${expected.size} API files match the build.`
    : `api-report: wrote ${expected.size} API files to api/.`,
);
