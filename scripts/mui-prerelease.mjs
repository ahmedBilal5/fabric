// Points every MUI package Fabric uses at its newest release, for the weekly
// prerelease workflow (.github/workflows/mui-prerelease.yml).
//
// For each package it takes the `next` dist-tag where that is newer than
// `latest`, and `latest` otherwise. It writes the versions to `pnpm.overrides`
// in the root package.json, so a `pnpm install --no-frozen-lockfile` afterwards
// installs them across the workspace. It prints the chosen versions as a
// Markdown table, which the workflow adds to the run summary.
//
// Never commit the change it makes to package.json.
//
//   node scripts/mui-prerelease.mjs           write the overrides
//   node scripts/mui-prerelease.mjs --dry-run only print the table
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dryRun = process.argv.includes("--dry-run");
const skip = new Set(["node_modules", "dist", "storybook-static", ".turbo"]);

// Every @mui package named in a workspace package.json.
function findPackageJsons(dir, found = []) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) findPackageJsons(path, found);
    else if (name === "package.json") found.push(path);
  }
  return found;
}

const manifests = ["package.json", ...findPackageJsons("packages"), ...findPackageJsons("apps")];
const names = new Set();
for (const path of manifests) {
  const pkg = JSON.parse(readFileSync(path, "utf8"));
  for (const field of ["dependencies", "devDependencies", "peerDependencies"]) {
    for (const name of Object.keys(pkg[field] ?? {})) {
      if (name.startsWith("@mui/")) names.add(name);
    }
  }
}

// Semver order, including prerelease identifiers (10.0.0-alpha.0 < 10.0.0-beta.0 < 10.0.0).
function compare(a, b) {
  const [coreA, preA] = splitVersion(a);
  const [coreB, preB] = splitVersion(b);
  for (let i = 0; i < 3; i++) {
    if (coreA[i] !== coreB[i]) return coreA[i] - coreB[i];
  }
  if (!preA.length || !preB.length) return preB.length - preA.length;
  for (let i = 0; i < Math.max(preA.length, preB.length); i++) {
    const x = preA[i];
    const y = preB[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (x === y) continue;
    const numX = /^\d+$/.test(x);
    const numY = /^\d+$/.test(y);
    if (numX && numY) return Number(x) - Number(y);
    if (numX !== numY) return numX ? -1 : 1;
    return x < y ? -1 : 1;
  }
  return 0;
}

function splitVersion(version) {
  const [core, ...pre] = version.split("+")[0].split("-");
  return [core.split(".").map(Number), pre.length ? pre.join("-").split(".") : []];
}

async function distTags(name) {
  const url = `https://registry.npmjs.org/-/package/${name.replace("/", "%2f")}/dist-tags`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

const rows = [];
const overrides = {};
for (const name of [...names].sort()) {
  const tags = await distTags(name);
  const useNext = tags.next && compare(tags.next, tags.latest) > 0;
  const version = useNext ? tags.next : tags.latest;
  overrides[name] = version;
  rows.push(`| ${name} | ${tags.latest} | ${version}${useNext ? " (next)" : ""} |`);
}

console.log("| Package | latest | Tested |\n| --- | --- | --- |");
console.log(rows.join("\n"));

if (!dryRun) {
  const root = JSON.parse(readFileSync("package.json", "utf8"));
  root.pnpm = { ...root.pnpm, overrides: { ...root.pnpm?.overrides, ...overrides } };
  writeFileSync("package.json", `${JSON.stringify(root, null, 2)}\n`);
}
