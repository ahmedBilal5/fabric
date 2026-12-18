# Fabric roadmap

Phases 0 to 6 built the components, page patterns, example admin app and docs site. Phases 7 to 10 lead to a 1.0 release: fix what is wrong today, settle the public API, bring the docs in line with the code, and keep up with new MUI versions.

Phases run in order. Items inside a phase can be built in parallel unless the phase says otherwise. Every item is a GitHub issue labelled by phase and size, and the pinned [Roadmap issue (#42)](https://github.com/ahmedBilal5/fabric/issues/42) links them all.

This file is the source of truth for scope. Issue state is the source of truth for progress.

## Done

| Phase | What shipped                                                                                                                                                                                                 | Issues  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| 0     | Quick wins: confirm dialog, toasts, page header, empty states, system pages, hooks and formatting helpers                                                                                                    | #1–#8   |
| 1     | List and detail pages: filter bar, saved views, bulk actions, key-value list, activity feed, comments                                                                                                        | #9–#17  |
| 2     | Forms: react-hook-form and zod bindings, form layout, file upload, specialised inputs, settings and wizard patterns                                                                                          | #18–#26 |
| 3     | Dashboards: charts package, stat cards, meters, dashboard pattern                                                                                                                                            | #27–#30 |
| 4     | Example admin app, landing-page demo, starter template                                                                                                                                                       | #31–#33 |
| 5     | Docs site: MDX pages, live examples, generated props tables, search                                                                                                                                          | #52–#55 |
| 6     | Docs moved from Storybook to the site; Storybook kept as the workshop                                                                                                                                        | #56–#58 |
| 7     | Fixes: docs corrections, a CI check that compiles the docs code samples, dialog heading, landing screens, settings                                                                                           | #77–#82 |
| 8     | Public API settled: no MUI re-exports or MUI components under Fabric names, the `Fabric` prefix everywhere, labels as written, API lists in CI, one shared version (0.3.0)                                   | #83–#88 |
| 9     | Docs: writing rules, site-wide mode and brand, an editing pass over every page, design tokens, icon gallery, responsive demo, theme builder (colors, font, corner radius), Known limitations, version policy | #89–#99 |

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
