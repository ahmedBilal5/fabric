# Moving Fabric to a new MUI major

Fabric supports one MUI major at a time, and support for a new one ships as a new Fabric major (see "Version policy" on the [Installation](../apps/site/content/docs/foundations/installation.mdx) page). This is the checklist for that move.

## While the new major is in prerelease

The [MUI prerelease](../.github/workflows/mui-prerelease.yml) workflow runs every Monday, and by hand from the Actions tab. For each MUI package Fabric uses, it installs the `next` tag where that is newer than `latest`, and `latest` otherwise. Then it runs the build, both typechecks, the docs code samples, the MUI class check, the unit tests, the Storybook build, the Storybook browser tests and the screenshot tests. The run summary lists the versions it tested.

- A failure opens an issue labeled `mui-prerelease`, or comments on the open one. A passing run comments on the open issue. Close it when the cause is fixed.
- Fix on `main` what works with both majors, such as moving off an API the new major removes. Leave the rest for the upgrade branch.
- To reproduce a run locally:

  ```bash
  node scripts/mui-prerelease.mjs      # writes pnpm.overrides to package.json
  pnpm install --no-frozen-lockfile
  pnpm build && pnpm typecheck && pnpm test   # and the other checks
  git checkout package.json pnpm-lock.yaml    # never commit the overrides
  ```

When screenshots differ, the run has a `screenshot-report` artifact: Playwright's report, with the expected image, the new one and the difference for each story. The MUI class check often names the cause: a style whose class MUI renamed.

## The upgrade

1. **Wait for the stable releases of both MUI and MUI X.** Fabric's MUI X packages need an MUI X release whose peer range includes the new MUI major. Until then, an app can't install both without peer warnings.
2. **Branch** from `main`, e.g. `mui-10`.
3. **Raise the ranges.** In every `package.json` (the root, `packages/**`, `apps/*` and the create-app template), change each `@mui/*` range in `peerDependencies` and `devDependencies` to the new major, e.g. `^10.0.0`. Replace the old range instead of adding to it: Fabric supports one major. List the files with:

   ```bash
   grep -rl '"@mui/' --include=package.json . --exclude-dir=node_modules
   ```

   Then run `pnpm install`.
4. **Work through the failures.** Run every check under "Validation" in `CLAUDE.md`, `pnpm check:mui-classes` and the browser tests (`pnpm test-storybook`). Then read MUI's [migration guide](https://mui.com/material-ui/migration/) and MUI X's [migration guide](https://mui.com/x/migration/) for the new major. For each removed or renamed prop, slot, class name or theme key, search the repository for it, including in docs pages and code samples.
5. **Check every theme override.**
   - `packages/theme/src/create-theme.ts`: the `styleOverrides`, `defaultProps` and `variants` of each `components.Mui*` entry. TypeScript checks the component and slot names, not the selectors inside a style.
   - Class selectors (`.MuiButton-root`, `.Mui-selected`) in `styled`, `sx` and style overrides: `pnpm check:mui-classes` lists each one the installed MUI doesn't generate. A renamed class doesn't fail the build; its style stops applying.
   - The type augmentation in `packages/theme/src/mui-overrides.ts`.
   - Looks: the `screenshots` job in CI fails on every component that looks different. Check each one, fix what isn't intended, and accept the rest with `pnpm screenshots:accept` (see `tests/screenshots/README.md`). The screenshots cover one story per component, so also go through Storybook, and run the theme audit (`scripts/theme-audit.mjs`) for contrast failures in each brand.
6. **Update the docs.** On the Installation page, the Requirements table, the "Version policy" section and its link to MUI's migration guide. Check the pitfalls in `CLAUDE.md` and `AGENTS.md` that name an MUI major (the MUI X selection model), and the Known limitations page.
7. **Release.** Add a changeset for every published package that says the new MUI major is required and links MUI's migration guide. From 1.0 it is a `major` changeset; before 1.0 a `minor` one, as the version policy allows. All packages share one version, so the whole set moves together.
