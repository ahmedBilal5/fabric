// Deletes the screenshots of stories the tests no longer capture (a story was renamed,
// removed or tagged `no-screenshot`). CI runs it after the tests, so the uploaded
// folder matches the stories exactly.
import { existsSync, readdirSync, rmSync } from "node:fs";
import { MODES, SNAPSHOT_DIR, selectStories, snapshotName } from "./stories.mjs";

const expected = new Set(
  selectStories().flatMap((id) => MODES.map((mode) => snapshotName(id, mode))),
);
let removed = 0;
for (const name of existsSync(SNAPSHOT_DIR) ? readdirSync(SNAPSHOT_DIR) : []) {
  if (name.endsWith(".png") && !expected.has(name)) {
    rmSync(new URL(name, SNAPSHOT_DIR));
    console.log(`removed ${name}`);
    removed++;
  }
}
console.log(`prune: ${removed} removed, ${expected.size} expected.`);
