# Screenshot tests

Screenshots of one story per component, in light and dark mode, compared with the PNGs in `__screenshots__/`. They catch changes in how components look, such as a theme override that stops applying after an MUI upgrade, which the browser tests don't check.

## What is captured

- One story per story file: the story named `Default`, or else the first. A story with a play function is captured after the play function finishes, with focus and hover cleared and MUI's click ripples hidden (`screenshot.css`).
- Tag a story `screenshot` to capture it as well, or `no-screenshot` to never capture it (for content that changes on its own).
- Each story is taken in a 1200 × 800 viewport (the full page when it is taller), with the date fixed at 15 January 2026, the UTC time zone and reduced motion.

## In CI

The `screenshots` job in `.github/workflows/ci.yml` runs on every pull request and push to `main`, after the `check` job. It runs in the Playwright Docker image (`mcr.microsoft.com/playwright`), so fonts and rendering are the same on every run. Screenshots taken anywhere else don't match the ones taken there.

The job takes every screenshot again, rewrites the ones that differ, and deletes the ones for stories it no longer captures. If anything changed, it fails, lists the files in the run summary, and uploads the new set as the `screenshots` artifact.

## Accepting a change

When the change is intended:

```bash
pnpm screenshots:accept     # downloads the artifact of the latest CI run for HEAD
git add tests/screenshots/__screenshots__
git commit -m "Update screenshots"
```

The pull request shows each changed image, with GitHub's image diff. To check them before accepting, download the artifact from the run page.

## Running locally

```bash
pnpm storybook:build
pnpm screenshots
```

Font rendering on your machine can differ from the Playwright image, so screenshots may not match the committed ones. Use a local run to look at the pages, not to accept changes. Playwright writes an HTML report with each difference to `tests/screenshots/report/`.

When the Playwright version in `pnpm-lock.yaml` changes, update the image tag in `ci.yml` and `mui-prerelease.yml`, and the version check in `ci.yml`. The CI job fails until they match.
