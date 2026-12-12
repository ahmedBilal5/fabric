# Fabric roadmap

Phases 0 to 6 built the components, page patterns, example admin app and docs site. Phases 7 to 10 lead to a 1.0 release: fix what is wrong today, settle the public API, bring the docs in line with the code, and keep up with new MUI versions.

Phases run in order. Items inside a phase can be built in parallel unless the phase says otherwise. Every item is a GitHub issue labelled by phase and size, and the pinned [Roadmap issue (#42)](https://github.com/ahmedBilal5/fabric/issues/42) links them all.

This file is the source of truth for scope. Issue state is the source of truth for progress.

## Done

| Phase | What shipped                                                                                                        | Issues  |
| ----- | ------------------------------------------------------------------------------------------------------------------- | ------- |
| 0     | Quick wins: confirm dialog, toasts, page header, empty states, system pages, hooks and formatting helpers           | #1–#8   |
| 1     | List and detail pages: filter bar, saved views, bulk actions, key-value list, activity feed, comments               | #9–#17  |
| 2     | Forms: react-hook-form and zod bindings, form layout, file upload, specialised inputs, settings and wizard patterns | #18–#26 |
| 3     | Dashboards: charts package, stat cards, meters, dashboard pattern                                                   | #27–#30 |
| 4     | Example admin app, landing-page demo, starter template                                                              | #31–#33 |
| 5     | Docs site: MDX pages, live examples, generated props tables, search                                                 | #52–#55 |
| 6     | Docs moved from Storybook to the site; Storybook kept as the workshop                                               | #56–#58 |

## Phase 7: Fixes

Errors on the live site and in the packages today. None depends on a later phase and most are a few lines each, so they ship first, as a patch release.

#78 also adds a CI check for the code samples in the docs. Phase 8 changes the imports in many samples, and the check catches any that are missed. In Phase 6, four samples lost their imports without anything failing.

| Issue | Name                         | Package    | Size |
| ----- | ---------------------------- | ---------- | ---- |
| #77   | Docs corrections             | docs       | S    |
| #78   | Code-sample check            | site, CI   | M    |
| #79   | FabricDialog heading         | components | S    |
| #80   | Landing page screens         | site       | S    |
| #81   | Sample data and housekeeping | various    | S    |
| #82   | Repository settings          | GitHub     | S    |

**#77 Docs corrections.** Correct what is wrong. The full rewrite of each page comes in Phase 9.

- Restore the import lines missing from the code samples on Icons, Detail page, Filter bar and List page.
- Remove statements the code doesn't support: reduced-motion handling on Skeleton, the saturation and lightness values on Avatar (the code uses `hsl(hue, 50%, 30%)`), "CSS Grid-based" on Grid, and the statements on Design tokens that don't match the token files.
- Remove the MUI v5 references on Grid and Tooltip.

**#78 Code-sample check.** A test that extracts each `ts` and `tsx` block from the docs (128 blocks on 76 pages), compiles it against the built packages and fails CI on an error. A block that is deliberately incomplete opts out with a marker on its fence.

**#79 FabricDialog heading.** The subtitle and close button render inside DialogTitle's `<h2>`, so the heading, and the dialog's accessible name, include the subtitle and the close button's label. Move them out of the heading. Patch changeset for `@fabric-kit/components`.

**#80 Landing page screens.**

- Admin console: the list page fills its sheet and the grid scrolls inside it. Today rows 7 to 10 are cut off.
- Admin console: "Invite member" opens an invite dialog. Today it does nothing.
- Check the other five screens (analytics dashboard, assistant, version history, workflow builder, workspace wizard) for cut-off content and controls that do nothing, and fix what turns up.

**#81 Sample data and housekeeping.**

- Replace company names taken from films and TV with plain names: Wayne Hardware, Stark Logistics and Umbrella Supplies in the invoice sample data, and Globex, Initech and Umbrella in the hooks stories.
- Set the root `engines.node` to `^20.19.0 || >=22.12.0`, the versions Vite 7 supports. It says `>=18` today.
- Add the Phase 6 entry to the site's what's-new list.

**#82 Repository settings.** Chosen to keep `main` working and releasable, not to add process for contributors.

- Turn on private vulnerability reporting. `SECURITY.md` tells reporters to use it, and it is off.
- Turn on Dependabot security alerts. They notify the maintainer of known vulnerabilities in dependencies and open no pull requests. Version-update pull requests stay off.
- Add a ruleset on `main`: changes arrive through a pull request, the CI `check` job must pass, and force-pushes and deletion are blocked. The repository admin can bypass it. A push to `main` deploys the site and can publish to npm, so `main` should only receive changes that passed CI. The Changesets "Version Packages" pull request runs no CI, because GitHub doesn't start workflows for pull requests opened with the default token, so it is merged with the bypass.
- Delete branches after merge, and delete the merged branches that are left (22 branches exist today).
- Turn off the wiki. The docs live on the site.

**Release:** a patch release of `@fabric-kit/components` (#79). The other items change only the site, docs or repository.

**Done when:** the code samples compile in CI, no statement found wrong in the audit remains, and the six landing screens show their full content with every visible control working.

## Phase 8: Settle the public API

`@fabric-kit/components` re-exports the whole of `@mui/material`, and each MUI X wrapper re-exports its MUI X package. `@fabric-kit/components` also exports MUI components under Fabric names, such as `FabricBox`. This makes MUI's API part of Fabric's: a change in any MUI release is a change in Fabric, and a reader can't tell which exports are Fabric's own.

After this phase, a Fabric package exports only what Fabric defines, and apps import MUI from MUI. The other breaking changes planned before 1.0 go into the same release, so Phase 9 documents the final API once instead of twice.

| Issue | Name                                     | Package                         | Size |
| ----- | ---------------------------------------- | ------------------------------- | ---- |
| #83   | Public API lists                         | CI                              | S    |
| #84   | Remove the blanket re-exports            | components, advanced-components | M    |
| #85   | Remove MUI components under Fabric names | components, kits                | M    |
| #86   | Naming and text case                     | components, kits                | S    |
| #87   | Shared version numbers                   | all                             | S    |
| #88   | Migration notes and checks               | all                             | S    |

Order: #83 first, so each later change shows in its pull request's diff. #88 last.

**#83 Public API lists.** A script writes each package's exports (name and kind, read from its built type declarations) to a file under `api/`, which is checked in. CI fails when the build and the file differ. Every change to the public API then shows in the pull request diff. This matters most after 1.0, when a breaking change needs a new major version.

**#84 Remove the blanket re-exports.** Six `export *` lines:

- `@fabric-kit/components`: `@mui/material` and `@mui/material/styles`
- `@fabric-kit/datagrid`: `@mui/x-data-grid`
- `@fabric-kit/charts`: `@mui/x-charts`
- `@fabric-kit/date-picker`: `@mui/x-date-pickers`
- `@fabric-kit/tree-view`: `@mui/x-tree-view`

Remove them, and the unused `src/mui/lab.ts`. The MUI packages are already peer dependencies, so apps have them installed and import names such as `GridColDef` and `useTheme` from MUI, as MUI's own docs show. Fabric's own helpers stay, such as `emptySelection` and `getSelectedCount` in `@fabric-kit/datagrid`.

**#85 Remove MUI components under Fabric names.** `@fabric-kit/components` exports 16 MUI components under `Fabric` names: `FabricBox`, `FabricList`, `FabricListItemText`, `FabricListItemAvatar`, `FabricRawListItem`, `FabricRawRadioGroup`, `FabricFormGroup`, `FabricFormControlLabel`, `FabricInputAdornment`, `FabricLocalizationProvider` and six `FabricTimeline*` names. It also exports `DatePicker`, `TimePicker`, `LocalizationProvider` and `AdapterDayjs` unchanged. A `Fabric` name should mean a Fabric component, with behaviour or styling of its own.

- Remove them. The kits (about 15 files) switch to the MUI names.
- Without the Timeline names, `@fabric-kit/components` no longer depends on `@mui/lab`, which is still in beta. Only `@fabric-kit/versioning` keeps it.
- The likely exception is the date-picker setup. If Fabric's pickers need `LocalizationProvider` with the Day.js adapter, Fabric provides that as a small component of its own.

**#86 Naming and text case.**

- Rename `CheckboxGroup` to `FabricCheckboxGroup`. Every other public component has the prefix.
- Remove `textTransform: "capitalize"` from Button, Menu, Alert, ActionBar, Stepper, Tabs, the sidebar, the user menu and the canvas builder (11 places). It rewrites the text an app passes in ("Send to iPhone" shows as "Send To IPhone"), and title case is an English convention. Components show labels as they are given, and apps write them in the case they want.

**#87 Shared version numbers.** Version all packages together with a Changesets `fixed` group, starting at 0.3.0. Package versions run from 0.1.1 to 0.2.2 today, so a question like "which Fabric works with MUI 10?" has no single answer. With shared versions, the version policy (#99) can say "Fabric 1.x supports MUI 9". The cost is a new version of packages that didn't change.

**#88 Migration notes and checks.** Each change in this phase updates its own call sites (kits, patterns, the admin app, the starter template, stories and docs samples), so CI stays green; the #78 check catches docs samples that are missed. This item covers what is left, and lands last:

- One table in the 0.3.0 changelog: each removed export and where to import it from now.
- The rule in CLAUDE.md and AGENTS.md: a Fabric package exports only what Fabric defines, and MUI names come from MUI.
- A final review of the API lists (#83), and an app scaffolded with `create-app` built and run against the new packages.

**Release:** 0.3.0, a breaking release. Before 1.0, a minor version may contain breaking changes.

**Done when:** no package re-exports an MUI package, no `Fabric` name is a plain MUI component, every public component has the `Fabric` prefix, the API lists are checked in and reviewed, and an app made with the starter template builds and runs against the new packages.

## Phase 9: Docs

The docs describe the code accurately and plainly, show examples at a size where they work, and say what Fabric doesn't do.

Order:

1. Writing rules (#89), so everything written after follows them.
2. Site changes (#90, #91), so the editing pass sees examples at their final size and theme.
3. The editing pass (#92), one section per pull request.
4. Visual foundations (#93 to #96). These can run alongside the editing pass.
5. Known gaps and the version policy (#97 to #99), which collect what the editing pass finds.

| Issue | Name                          | Package                     | Size |
| ----- | ----------------------------- | --------------------------- | ---- |
| #89   | Writing rules                 | docs                        | S    |
| #90   | Site-wide appearance control  | site                        | M    |
| #91   | Example sizing                | site                        | M    |
| #92   | Editing pass                  | docs                        | L    |
| #93   | Design tokens page            | site, docs                  | M    |
| #94   | Icon gallery                  | site, docs                  | S    |
| #95   | Responsive design demo        | site, docs                  | S    |
| #96   | Theme builder                 | site, docs                  | L    |
| #97   | Accessibility and layout gaps | date-picker, canvas-builder | M    |
| #98   | Known limitations page        | docs                        | S    |
| #99   | Version policy                | docs                        | S    |

**#89 Writing rules.** A `docs/WRITING.md`, linked from CLAUDE.md and AGENTS.md:

- Voice: state what the code does. No marketing language, filler, or promises about future work.
- Every statement about behaviour matches the code, or it comes out. Code samples compile (#78 checks this).
- Page templates for component, pattern and guide pages, with the sections each needs. "Accessibility" appears only when there is something specific to the component to say. "Relation to MUI" becomes one line that names the MUI component and links its API page.
- Limitations: say what doesn't work and link the issue, without apology or a promised date.
- Spelling (British, as the docs use now) and sample data (Acme, Northwind, example.com).

**#90 Site-wide appearance control.**

- One control in the site header for the mode (light, dark or system) and the brand (Fabric, Ocean or Forest), saved in the browser.
- Every example follows it, and the per-example switches are removed.
- Prerendered pages set the mode before the first paint, so a dark page doesn't flash light while loading.
- The landing page uses the same control, and its screens follow it.

**#91 Example sizing.**

- Examples use the full width of the main column instead of the 46rem text column.
- Full-screen examples (app shell, page patterns, kits) render at a desktop width of 1280px and are scaled to fit. Today they render at about 734px, below MUI's `md` breakpoint (900px), so they show the tablet layout. Each gets an "Open full size" link.
- Example frames take the height of their content, so no example is cut off or scrolls inside a frame that is too short.

**#92 Editing pass.** One pull request per group. For each page: check every statement against the source and remove what doesn't match, apply `docs/WRITING.md`, and check each example at its new size.

- a. Getting started: Welcome, Installation, Bundle size, Hooks, Contributing, and the landing page text. Welcome gets one line of background: "Fabric began as an internal design system used in production. This is its open-source rewrite." It links to a longer write-up on the maintainer's site once one exists.
- b. Components and Primitives: 62 pages, in three pull requests.
- c. Advanced components, Charts, Forms and Kits: 28 pages.
- d. Patterns and Examples: 9 pages.
- e. Each package's README, which is the page npm shows.

Design tokens, Icons, Responsive design and Theming are rewritten in #93 to #96.

**#93 Design tokens page.** Swatches for every palette colour in light and dark for each brand, each with its contrast ratio against the text colour used on it. The spacing, radius, shadow and type scales drawn at size. Values are read from the theme at build time, so the page can't drift from the code.

**#94 Icon gallery.** A searchable grid of the icon set. Selecting an icon copies its import line.

**#95 Responsive design demo.** A frame the reader can resize, showing a layout as it reflows, with the breakpoint values marked.

**#96 Theme builder.** Choose brand colours, corner radius and font, preview real components in light and dark, and copy the resulting `createFabricTheme` call. Moved here from Later (#38). A possible addition: apply the built theme to every example on the site through the #90 control.

**#97 Accessibility and layout gaps.** Fix the gaps found in Phase 6:

- FabricDateRangePicker's helper text isn't linked to its inputs with `aria-describedby`, so screen readers don't announce it.
- Renaming a canvas node has no keyboard path.
- FabricCanvasWorkspaceTopBar's items overlap at widths around 620px.

Anything not fixed goes on the Known limitations page.

**#98 Known limitations page.** One page listing what Fabric doesn't do or does only in part, each with a link to its issue. It is started with the Getting started group of #92 and added to as the editing pass finds more. Candidates to verify: built-in strings in English only and no right-to-left layout (#39), no high-contrast theme (#38), MUI X Pro features not available.

**#99 Version policy.** A section on the Installation page:

- Fabric supports one MUI major version at a time: today MUI 9 and MUI X 9, with React 18 or 19.
- Support for a new MUI major ships as a new Fabric major. Only the latest Fabric major gets fixes.
- Before 1.0, a minor release may contain breaking changes, and its changelog says how to migrate. From 1.0, breaking changes need a major release.
- Apps on MUI 5 to 7 upgrade to MUI 9 first, using MUI's migration guides.

**Release:** #97 ships as patch releases. The rest changes only the site and docs.

**Done when:** every page has been checked against the code, examples follow the site-wide mode and brand, the foundations pages show tokens, icons and breakpoints visually, and the Known limitations page and version policy are published.

## Phase 10: MUI compatibility

Find out what a new MUI major breaks while it is in prerelease, not when users upgrade. `@mui/material` 10.0.0-alpha.0 is already published under the `next` tag.

| Issue | Name                        | Package | Size |
| ----- | --------------------------- | ------- | ---- |
| #100  | MUI prerelease job          | CI      | S    |
| #101  | Upgrade checklist           | docs    | S    |
| #102  | Screenshot tests (optional) | CI      | L    |

**#100 MUI prerelease job.** A weekly scheduled workflow, which can also be run by hand. It installs the newest MUI releases (the `next` tag where it is newer than `latest`), then runs the build, typecheck, tests and Storybook build. On failure it opens a tracking issue, or comments on the open one. It doesn't block pull requests. MUI X has no v10 prerelease yet (its `next` tag points to 9.0.0-rc.0), so until it does, the job tests MUI 10 with MUI X 9.

**#101 Upgrade checklist.** A `docs/MUI-UPGRADES.md`, linked from CLAUDE.md and AGENTS.md, with the steps for moving Fabric to a new MUI major: raise the peer ranges on a branch, work through the prerelease job's failures and MUI's migration guide, check every theme override, release a new Fabric major, and update the version policy.

**#102 Screenshot tests (optional).** Screenshots of every story in light and dark, compared in CI (Later #41). The prerelease job catches type errors and broken behaviour, but much of what breaks in an MUI upgrade is visual: theme overrides target class names and slots that MUI can rename. Screenshots catch that. They are also the hardest of these to keep reliable, because fonts and rendering have to match between runs.

## 1.0

1.0 means the public API is stable: from then on, a breaking change needs a new major version. There is no date. Release it when all of these hold:

- Phase 8 is done and no other breaking change is planned.
- Phase 9 is done: every page has been checked against the code, and the Known limitations page and version policy are published.
- The prerelease job (#100) is running.
- The API lists (#83) have had a final review.

Not required, but worth having first: an app outside this repository built with Fabric. It will find problems the example apps don't.

All packages release as 1.0.0 together (#87). Progress is tracked in #103.

## Later

Worth building but not ordered yet. Pick them up when the phases above are done, or sooner if someone wants one.

| Issue | Area                   | Items                                                                                                                                                                                                                             |
| ----- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #34   | Business-app kits      | Users and team management (invite, members, roles); permissions matrix; billing (plan cards, usage, invoices); API keys and webhooks; approval flow; CSV import wizard; export dialog; notification preferences; audit-log viewer |
| #35   | Advanced inputs        | Rich text and markdown editors; filter or query builder; schedule (cron) picker; user, team and role picker; time-zone, country and language selects; inline edit; colour picker; rating; range slider                            |
| #36   | Data display           | Kanban board; calendar and agenda views; card lists and galleries                                                                                                                                                                 |
| #37   | Overlays and feedback  | Command palette for actions (⌘K); hover cards; guided tours and onboarding checklists; page loading bar; keyboard-shortcut help dialog                                                                                            |
| #38   | Theme extras           | Density setting (compact or comfortable); high-contrast theme. The theme builder moved to Phase 9 (#96).                                                                                                                          |
| #39   | i18n and accessibility | Translations for built-in strings; right-to-left layout; skip link, live-region announcer, visually hidden text, focus helpers                                                                                                    |
| #40   | Design handoff         | Tokens exported as CSS variables and JSON; a Figma kit                                                                                                                                                                            |
| #41   | Quality                | Visual regression tests (see #102); a bundle-size budget; a guide to adopting Fabric in an existing MUI app                                                                                                                       |
| #49   | Landing page refresh   | Lazy-loaded screens and split chunks; demos rebuilt from the page patterns, charts and wizard; every package in the table; a docs finder generated from the docs pages; the starter command in the hero                           |
| #50   | Site-wide              | Links between the site, docs and example app; social preview and Open Graph tags; a 404 page; a what's-new strip                                                                                                                  |

## Definition of done

An item is done when it ships with all of these:

- Colours, spacing and type from the theme only, so Fabric, Ocean and Forest all apply in light and dark mode
- Keyboard and screen-reader support, checked with the Storybook accessibility panel
- Storybook stories for every variant and a docs page with usage guidance
- Every statement in the docs matches the code, and the code samples compile
- Unit tests for behaviour, and a changeset
- No paid MUI X packages and no new heavy dependencies without discussion

## Decisions

- **Tracking:** every item is a GitHub issue, labelled by phase and size. The pinned [Roadmap issue](https://github.com/ahmedBilal5/fabric/issues/42) links them all.
- **Page patterns** go in `@fabric-kit/patterns`, not `@fabric-kit/layout`.
- **Hooks and formatting helpers** ship as one package, `@fabric-kit/hooks`.
- **Docs site:** the docs are built into `apps/site` (MDX, prerendered) rather than a docs framework, so they share the site's design and full control of MUI theming. Storybook stays as the workshop, and its stories are the docs examples.
- **Exports:** a Fabric package exports only what Fabric defines. Apps import MUI names from MUI (#84, #85).
- **Text case:** components show labels as they are given. None applies CSS capitalisation (#86).
- **Versions:** all published packages share one version number, from 0.3.0 (#87).
- **Rich text editor:** still open. Quill was removed when the version-history kit was made generic: it was hard-wired to preview Quill content, so it now takes a preview function and works with any content format. Fabric no longer depends on any editor, so the choice (Tiptap, Lexical or another) is free. Ask the maintainer before picking one.
