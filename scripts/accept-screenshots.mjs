// Accepts the screenshots CI took for the current branch: downloads the `screenshots`
// artifact of the latest CI run for this commit into tests/screenshots/__screenshots__,
// replacing what is there. Commit the result; the pull request shows each changed image.
//
//   pnpm screenshots:accept            the latest CI run for HEAD
//   pnpm screenshots:accept <run-id>   a specific run
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = "tests/screenshots/__screenshots__";
const run = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8" }).trim();

let runId = process.argv[2];
if (!runId) {
  const sha = run("git", ["rev-parse", "HEAD"]);
  const runs = JSON.parse(
    run("gh", [
      "run",
      "list",
      "--workflow",
      "ci.yml",
      "--commit",
      sha,
      "--json",
      "databaseId,status,conclusion",
    ]),
  );
  const latest = runs[0];
  if (!latest) {
    console.error(`No CI run for ${sha.slice(0, 7)}. Push the branch and wait for CI.`);
    process.exit(1);
  }
  if (latest.status !== "completed") {
    console.error(`CI run ${latest.databaseId} hasn't finished yet.`);
    process.exit(1);
  }
  runId = String(latest.databaseId);
}

const download = mkdtempSync(join(tmpdir(), "fabric-screenshots-"));
try {
  execFileSync("gh", ["run", "download", runId, "--name", "screenshots", "--dir", download], {
    stdio: "inherit",
  });
} catch {
  console.error(
    `Run ${runId} has no screenshots artifact. CI uploads one only when the screenshots changed.`,
  );
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
for (const name of readdirSync(dir)) if (name.endsWith(".png")) rmSync(join(dir, name));
cpSync(download, dir, { recursive: true });
rmSync(download, { recursive: true });
console.log(run("git", ["status", "--short", "--", dir]) || "No changes.");
