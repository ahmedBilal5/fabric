// Picks the stories the screenshot tests capture, from a Storybook build's index.json.
//
// One story per component (story file): the one named "Default", or else the first.
// A story with a play function is captured after it finishes.
// A story tagged `screenshot` is captured as well, and a story tagged `no-screenshot`
// is never captured, e.g. `tags: ["test", "no-screenshot"]` on a story whose content
// changes on its own.
import { readFileSync } from "node:fs";

export const MODES = ["light", "dark"];
export const SNAPSHOT_DIR = new URL("./__screenshots__/", import.meta.url);

/** The story ids to capture, in index order. */
export function selectStories(
  indexPath = new URL("../../storybook-static/index.json", import.meta.url),
) {
  const { entries } = JSON.parse(readFileSync(indexPath, "utf8"));
  const stories = Object.values(entries).filter(
    (entry) => entry.type === "story" && !entry.tags?.includes("no-screenshot"),
  );
  const byTitle = new Map();
  for (const story of stories) {
    if (!byTitle.has(story.title)) byTitle.set(story.title, []);
    byTitle.get(story.title).push(story);
  }
  const picked = new Set();
  for (const group of byTitle.values()) picked.add(pickOne(group).id);
  for (const story of stories) if (story.tags?.includes("screenshot")) picked.add(story.id);
  return stories.filter((story) => picked.has(story.id)).map((story) => story.id);
}

function pickOne(group) {
  return group.find((story) => story.name === "Default") ?? group[0];
}

/** The file name of a story's screenshot in one mode. */
export function snapshotName(id, mode) {
  return `${id}--${mode}.png`;
}
