// Fails when the code uses an MUI class name (`.MuiButton-root`, `.Mui-selected`)
// that the installed MUI packages don't generate.
//
// Theme overrides and `sx` styles often select MUI's classes. When MUI renames or
// removes one, nothing fails: the style stops applying. This check reads every
// class from the `*Classes` objects the MUI packages export (`buttonClasses`,
// `gridClasses`, …) and reports each selector that isn't one of them. The weekly
// MUI prerelease workflow runs it against the next MUI major.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative } from "node:path";

const require = createRequire(join(process.cwd(), "package.json"));
const packages = [
  "@mui/material",
  "@mui/lab",
  "@mui/x-charts",
  "@mui/x-data-grid",
  "@mui/x-date-pickers",
  "@mui/x-tree-view",
];
const roots = ["packages", "apps", ".storybook"];
const skip = new Set(["node_modules", "dist", "storybook-static", ".turbo"]);
const extensions = /\.(ts|tsx|mdx|css)$/;
const selector = /\.(Mui[A-Za-z]*-[A-Za-z]+(?:--[A-Za-z]+)?)/g;

// Some class objects are exported only from a subpath (`@mui/x-date-pickers/internals`),
// so read every entry point in each package's export map.
const known = new Set();
for (const name of packages) {
  const { exports: map } = require(`${name}/package.json`);
  const subpaths = Object.keys(map).filter((key) => !key.includes("*") && !key.endsWith(".json"));
  for (const subpath of subpaths) {
    let entry;
    try {
      entry = await import(require.resolve(`${name}${subpath.slice(1)}`));
    } catch {
      continue; // e.g. a date adapter whose date library isn't installed
    }
    for (const [key, value] of Object.entries(entry)) {
      if (!key.endsWith("Classes") || !value || typeof value !== "object") continue;
      for (const classes of Object.values(value)) {
        if (typeof classes === "string") for (const c of classes.split(" ")) known.add(c);
      }
    }
  }
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (extensions.test(name)) files.push(path);
  }
  return files;
}

const unknown = [];
let count = 0;
for (const file of roots.flatMap((root) => walk(root))) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    for (const [, className] of line.matchAll(selector)) {
      count++;
      if (!known.has(className)) {
        unknown.push(`${relative(process.cwd(), file)}:${index + 1}  ${className}`);
      }
    }
  });
}

if (unknown.length) {
  console.error(
    `check-mui-classes: ${unknown.length} MUI class names that the installed MUI packages don't generate:\n`,
  );
  console.error(unknown.join("\n"));
  process.exit(1);
}
console.log(`check-mui-classes: all ${count} MUI class selectors exist (${known.size} known).`);
