# Fabric: contributor and agent guide

Fabric is a free, open-source design system built on top of MUI. It adds design tokens, a themed MUI setup, layout primitives, polished component wrappers, styled MUI X controls (free tiers only), and higher-level kits such as an app shell, global search, a chat panel and a workflow canvas.

Think like a design-system maintainer: the goal is stable, well-documented packages that many apps can adopt, not just code that compiles.

`CLAUDE.md` and `AGENTS.md` hold the same text, for different coding agents. CI fails if they differ, so change both.

## Roadmap and current work

- **Scope:** [`docs/ROADMAP.md`](docs/ROADMAP.md) lists every phase and item, with its issue number.
- **Progress:** the pinned [Roadmap issue #42](https://github.com/ahmedBilal5/fabric/issues/42) and the issues it links. An item is done when its issue is closed.
- **Done:** Phases 0 to 11 (#1–#33, #52–#58, #77–#102, #154–#156). **Next:** the 1.0 release (#103). The unordered "Later" items (#34–#41, #49, #50) can be picked up any time; ask the maintainer first.
- One branch per phase (or per item), cut from `main`, e.g. `phase-2-forms`. Open the PR against `main` with `Closes #n` for each item, so the issues close on merge. Don't stack a PR on another unmerged branch: Phase 1 was once merged into its base branch instead of `main` by mistake.
- When issues close, tick their boxes in #42.

## Layers

Fabric is built bottom-up. Each layer may use any layer below it, never above.

```
design-tokens → theme → primitives → components → advanced-components → kits/* → patterns
```

| Layer | Package(s)                                                                       | Rules                                                                         |
| ----- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1     | `@fabric-kit/design-tokens`                                                      | Plain TS values. No React, no MUI.                                            |
| 2     | `@fabric-kit/theme`                                                              | MUI theme built from tokens.                                                  |
| 3     | `@fabric-kit/primitives`                                                         | Layout and text: Flex, Stack, Inline, Grid, Text, Surface.                    |
| 4     | `@fabric-kit/components`                                                         | Fabric wrappers around MUI components.                                        |
| 5     | `@fabric-kit/datagrid`, `date-picker`, `tree-view`, `charts`, `forms`            | Styled MUI X controls (free MIT tier only), and form bindings and layout.     |
| 6     | `@fabric-kit/layout`, `global-search`, `chatbot`, `versioning`, `canvas-builder` | Composed, app-level kits. Kits must not depend on each other.                 |
| 7     | `@fabric-kit/patterns`                                                           | Whole pages (system, list, detail, form, settings, dashboard) from any layer. |

`@fabric-kit/forms` binds the inputs from `components` and `date-picker` to React Hook Form, so it may use other layer-5 packages; nothing below it may use it.

`@fabric-kit/icons` sits beside the stack and can be used by any layer from 3 up. `@fabric-kit/hooks` (React hooks and `Intl` formatting helpers, no MUI) also sits beside it and can be used by any layer from 3 up.

`apps/site` is the landing page (Vite + React). It dogfoods the packages: every screen on it is built from Fabric. Its own chrome follows the Hallmark stamp at the top of `apps/site/src/styles/page.css`, and its colors follow the brand and mode picked in the appearance control: `apps/site/src/styles/tokens.css` has a set of color variables for each brand, and `data-brand` on `<html>` picks one. It also hosts the docs at `/fabric/docs/` (see "Docs and stories" below). Its sidebar is generated at build time from the site's docs pages (`apps/site/docs-index.ts`), so new pages show up without editing the site. Search (`/` or Ctrl/Cmd+K) covers the full text of the docs pages, indexed by Pagefind after the prerender. Pagefind indexes only the docs `<article>`; mark anything in it that isn't content with `data-pagefind-ignore`. When a roadmap phase ships, update `WHATS_NEW` in `apps/site/src/links.ts`. The link preview image `apps/site/public/og-image.png` is a screenshot of `apps/site/social/og-image.html`, and `apps/site/404.html` is the page GitHub Pages shows for missing paths.

`apps/admin` is the example admin app (Vite + React, hash routing, mock data): a dashboard, customer list, detail and form pages, and settings, built only from Fabric. It deploys to `/fabric/admin/` beside the site, and its stories are `Examples/Admin app`. Use it to check that new patterns fit a real app.

`packages/create-app` is the starter CLI. Its `template/` folder is a workspace package (`fabric-app-template`), so CI builds and typechecks it. Keep the template's Fabric dependencies as `workspace:^`: the CLI's build records the current versions in `dist/versions.json` and swaps them in when it scaffolds an app.

Both apps load each page with `React.lazy` and put React, MUI, charts and the data grid in their own chunks (see `apps/site/content/docs/foundations/bundle-size.mdx`). Keep it that way: when Vite warns about a big chunk, split it instead of raising `chunkSizeWarningLimit`.

Reuse lower layers instead of rebuilding them. A kit that needs a table uses `@fabric-kit/datagrid`.

## Non-negotiables

- **No paid dependencies.** Never import `@mui/x-*-pro`, `@mui/x-*-premium` or `@mui/x-license`.
- **No backend assumptions.** Kits take async functions (`onSearch`, `onFetchPage`, `onSend`) and never call a specific API, GraphQL client or env var.
- **No product-specific names.** Use neutral sample data in stories (Acme, Northwind, example.com).

## Component quality bar

- Public components are prefixed `Fabric`, and a `Fabric` name always means a Fabric component, with behavior or styling of its own. Don't export a plain MUI component under a `Fabric` name.
- A Fabric package exports only what Fabric defines. MUI names come from MUI: apps and Fabric's own packages import `Box`, `GridColDef` or `useTheme` from `@mui/*`, not through a Fabric package, and no package has an `export *` from MUI. The one exception is `zodResolver` in `@fabric-kit/forms`. `api/<package>.md` marks anything exported from another package, so a new one shows in review.
- One name, one component: two packages don't export a component under the same name.
- Props are typed and intentional. No `any`.
- Support `className`, `sx`, refs, disabled/loading/error states and accessibility where they apply.
- Use `ReactNode` for labels and content where realistic.
- Every export has JSDoc.
- Don't remove MUI capabilities without a reason; Fabric should feel like MUI with better defaults.

## Styling

- Spacing, type, shadows, z-index and motion come from `@fabric-kit/design-tokens`.
- Corner radii use `radius` from `@fabric-kit/theme` (`radius.md`, `radius.lg`, …, or `radiusTimes(n)` off the scale). They are multiples of the theme's `shape.borderRadius`, so an app's radius reaches every component. Use the `radii` tokens only for a corner that must stay fixed.
- Colors come from MUI CSS variables, e.g. `var(--mui-palette-text-primary)`, so dark mode works.
- Charts take series colors from `theme.palette.chart.categorical` (a fixed order checked for color-blind readers) and a single series from the primary color. Status colors are only for meaning (good or bad), never for "series 4".
- Avoid hardcoded hex values, raw pixel values and magic z-indexes.
- A selector for an MUI class (`.MuiButton-root`, `.Mui-selected`) must name a class MUI generates. MUI X 9 renamed several (`MuiPickersDay` became `MuiPickerDay`), and a stale one fails silently. `pnpm check:mui-classes` checks every selector against the classes the installed MUI packages export, and CI runs it.
- New tokens need a design reason, not a one-off need.
- Prefer Fabric primitives (`FabricFlex`, `FabricStack`, `FabricText`, …) over raw layout code.

## Docs and stories

The docs live on the site, at `/fabric/docs/`. Storybook is the workshop at `/fabric/storybook/`: stories, controls and browser tests, with no MDX pages.

- **Site docs pages** are MDX in `apps/site/content/docs/<section>/<page>.mdx`, with frontmatter `title`, `description` (one sentence) and `nav` (the Storybook-style place, e.g. `Foundations/Installation`). The page's `#` heading comes from `title`, so start the body with prose and use `##` and `###`. Every page is prerendered to `/fabric/docs/<section>/<page>/`.
- **Old links:** pages that moved from Storybook keep `replaces: [<storybook-docs-id>]`, so old `?path=/docs/…` URLs redirect, from the site and from Storybook (`.storybook/manager-head.html` sends them to the site). Don't remove it. The sidebar order follows `ORDER` in `apps/site/docs-nav.ts` (keep it in step with `storySort` in `.storybook/preview.tsx`).
- **Links between pages:** write `[Theming](?path=/docs/foundations-theming--docs)`. The site sends it to the moved page or to Storybook, and the build fails on an id that doesn't exist.
- **Live examples:** import the stories as a namespace and write `<Example of={ButtonStories.Default} />` (see `apps/site/content/docs/components/button.mdx`). The example runs the story in its own frame (`example.html`), with the story's code and an "Open in Storybook" link. Every example shows the mode (light, dark or system) and brand chosen with the appearance control in the site header (`apps/site/src/appearance.ts`); the frames read the same browser storage as the page. Examples use the main column's full width. A full-screen story (`layout: "fullscreen"`) is drawn at 1280px and scaled to fit, with an "Open full size" link; a whole page that sizes to its content asks for the same with `parameters: { example: { width: "desktop" } }` (see the page patterns' stories). The code shown is built from the story's `render` or `args`, so write stories the way an app would use the component. Pass `height` for an example that needs room before it loads.
- **Code samples:** every `ts` and `tsx` block in the docs is compiled against the built packages (`pnpm check:samples`, run in CI after the build). A plain ` ```tsx ` block is a complete sample: it imports every Fabric export it uses. Mark a few lines taken out of a larger file ` ```tsx snippet `, and Fabric's imports are assumed. ` ```tsx nocheck ` skips a block that isn't valid code on its own, such as a list of props; keep those rare. Names a sample doesn't define (`rows`, `save`, `<App />`) are typed `any`, so props and values are still checked.
- **Props tables:** write `<PropsTable of="FabricButton" />`. When two packages export the same name, add the package folder: `<PropsTable of="primitives/FabricGrid" />`. It is generated from the component's TypeScript types and JSDoc at build time (`apps/site/props.ts`): the component's own props in full, and the ones it inherits from MUI by name with a link to MUI's docs. So a prop's JSDoc is its documentation: write it as a sentence, and add `@default` when the default isn't in the destructuring.

Every public component has a docs page on the site (`apps/site/content/docs/<section>/<page>.mdx`) and stories in Storybook. Write docs, READMEs, JSDoc and changesets by [`docs/WRITING.md`](docs/WRITING.md): plain statements that match the code, US spelling, and the templates for component, pattern and guide pages. A component page covers what the component is and when to use something else, an example, one section per feature or state, "Accessibility" only when there is something specific to say, "Limitations" when there are some, and "API" with one line naming the MUI component it builds on and the props table.

Stories cover the default, common variants, disabled/loading/error/empty states, long content, controlled usage, and keyboard behavior where it matters. Use realistic sample data.

## How existing work is laid out

Phases 0 and 1 set these conventions. Follow them so new work looks the same.

- **Files:** a component lives in `packages/<pkg>/src/FabricX/index.tsx` (extra files in the same folder) and is exported from `src/index.ts`. In `components`, `FabricX.stories.tsx` sits beside the source. In `datagrid`, `charts` and `patterns` stories live in the package's `docs/` folder, with shared sample data (`docs/sampleData.ts`, `docs/invoices.tsx`). Docs pages are MDX in `apps/site/content/docs/`.
- **Stories:** titles are `Components/FabricX`, `Advanced Components/FabricX`, `Forms/<Topic>` (form layout, bindings, wizard), `Charts/<Topic>` (bar chart, stat card, …), `Patterns/<Name>` or `Examples/<App>`. Add `tags: ["test"]` so the stories run as browser tests (`pnpm test-storybook`), and use `play` functions for interactions.
- **Screenshots:** CI screenshots one story per story file in light and dark mode (the `Default` story, or else the first, after its play function) and compares them with `tests/screenshots/__screenshots__/` (see [`tests/screenshots/README.md`](tests/screenshots/README.md)). When a change to how something looks is intended, the `screenshots` job fails; run `pnpm screenshots:accept` and commit the images. Take screenshots only in CI: local fonts render differently. Tag a story `no-screenshot` if its content changes on its own, or `screenshot` to capture it as well.
- **Unit tests:** put pure logic (parsing, URL sync, selection maths) in plain `.ts` files and test it in Node. Each package with tests has a `vitest.config.ts` (`environment: "node"`, `include: ["test/**/*.test.ts"]`) and a `test` script.
- **Dependencies between packages:** add `workspace:*` to `package.json` and a reference in `tsconfig.json`. Keep to the layer order.
- **Data stays with the app:** patterns take rows, values and callbacks. They never fetch.
- **Accessibility:** use an explicit `aria-label` when a button's visible text is split up (e.g. "Status: 2 selected"), `aria-live="polite"` for counts that change, `role="toolbar"` / `role="search"` where they fit, `menuitemcheckbox` / `menuitemradio` in choice menus, Escape to dismiss, and respect reduced motion.
- **Public API:** `api/<package>.md` lists every export of each published package, read from the built type declarations; an export that comes from another package says so. CI fails when a list doesn't match the build. After changing what a package exports, run `pnpm build && pnpm api:update` and commit the lists, so the change shows in the pull request.
- **Changesets:** one per package per feature, `minor` for new features and `patch` for fixes (see the `phase-1-*` files in `.changeset/`).
- **Docs:** when adding a package or pattern, update the package README, the package table in the root `README.md`, and the layers table on the Welcome page (`apps/site/content/docs/foundations/welcome.mdx`).

## Pitfalls

- **MDX braces:** `{word}` in MDX prose is run as JavaScript and crashes the docs page. Put it in backticks.
- **Fake secrets:** GitHub push protection rejects realistic sample keys such as `sk_live_…`. Use `example-key-…`.
- **Storybook on WSL:** with the repo on `/mnt/c`, the dev server (port 6007) doesn't see edited or new files. Restart it.
- **Grid checkboxes:** Fabric's data grid hides row checkboxes until hover. `FabricListPage` forces them visible when there are bulk actions.
- **Selection model:** in MUI X v9 it is `{ type: "include" | "exclude", ids: Set }`, not an array. Use `getSelectedCount` and `emptySelection` from `@fabric-kit/datagrid`.
- **Fading elements in tests:** wrap visibility checks in `waitFor`. While a dialog closes the page is still `aria-hidden`, so role queries after it need `waitFor` too.
- **Confirm dialogs** (`useConfirm`) have `role="alertdialog"`, not `dialog`.
- **Flag emoji** don't render on Windows or Linux. Show country codes as text.
- **Colors in JS:** with Fabric's CSS-variables theme, `useTheme().palette` stays on the light scheme in dark mode. Where you need a real color value (SVG attributes, charts), resolve the scheme with `useColorScheme()` and read `theme.colorSchemes[mode].palette`, as `useChartPalette` does.
- **Slow stories:** under a full run the `Scales` story can time out. Rerun it alone before treating it as a failure.
- **`width: 1` in `sx` means 100%,** not 1px (MUI turns numbers from 0 to 1 into percentages). Visually hidden text needs `width: "1px", height: "1px"`, or it stretches across the page and makes it scroll sideways.
- **Semantic elements:** `FabricText` has no `component` prop typing. Use `styled("time")` (or similar) when you need a specific element.

## Working rules for agents

- Commit and push only when the maintainer asks. Branch first; never commit to `main`.
- Never copy code, config, `.env` files or git history from a private or commercial codebase. Fabric is an open-source fork, and the original's MUI X license key must never appear here.
- End commit messages with a `Co-Authored-By` line for the agent that wrote them.
- Run the checks below before saying something works, and report failures as they are.

## Validation

Run the smallest meaningful check after each change:

1. `pnpm --filter <package> typecheck`
2. `pnpm typecheck:stories`
3. `pnpm typecheck` at the root
4. `pnpm storybook:build` when docs or stories changed
5. `pnpm site:build` when the site or a package it uses changed
6. A visual check in Storybook when UI changed

Don't claim success without validation. Fix the source of a failure; don't silence it with casts, ignores or looser config.

## Releases

Fabric uses [Changesets](https://github.com/changesets/changesets). Add one with `pnpm changeset` for any user-facing change. All published packages share one version number: they are a `fixed` group in `.changeset/config.json`, so a release bumps every package to the same version, changed or not. Add a new published package to that group. Merging to `main` opens a "Version packages" PR; merging that publishes to npm through npm trusted publishing, so no npm token is stored. A ruleset on `main` requires a pull request with a passing `check` job. The Changesets action opens the "Version packages" PR as `github-actions[bot]`, so GitHub holds that PR's CI run until someone approves it (the run shows "Approval required"). Approve it from the PR's Checks tab, or with `gh api -X POST repos/ahmedBilal5/fabric/actions/runs/<run-id>/approve`; the PR can merge once that run passes. The release workflow also starts CI on the release branch (`gh workflow run ci.yml`), which shows results early, but that run alone does not unblock the merge. A new package has to be published once by hand and connected to `release.yml` on npmjs.com before CI can publish it (see `CONTRIBUTING.md`). `pnpm pages:build` assembles the site and Storybook into `_site/` for GitHub Pages.

## MUI versions

Fabric supports one MUI major at a time. The weekly MUI prerelease workflow (`.github/workflows/mui-prerelease.yml`) builds and tests Fabric against the next MUI major while it is in prerelease, and opens an issue labeled `mui-prerelease` when that fails, including when the screenshots differ. [`docs/MUI-UPGRADES.md`](docs/MUI-UPGRADES.md) is the checklist for moving Fabric to a new MUI major.
