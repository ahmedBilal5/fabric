# @fabric-kit/components

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/primitives@0.8.0
  - @fabric-kit/hooks@0.8.0
  - @fabric-kit/icons@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/hooks@0.7.1
- @fabric-kit/icons@0.7.1
- @fabric-kit/primitives@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/primitives@0.7.0
  - @fabric-kit/hooks@0.7.0
  - @fabric-kit/icons@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/hooks@0.6.1
  - @fabric-kit/icons@0.6.1
  - @fabric-kit/primitives@0.6.1

## 0.6.0

### Patch Changes

- 18ca0de: Corners follow the theme's `shape.borderRadius`. With the default base of 4px they look the same as before.
- Updated dependencies [18ca0de]
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/primitives@0.6.0
  - @fabric-kit/design-tokens@0.6.0
  - @fabric-kit/hooks@0.6.0
  - @fabric-kit/icons@0.6.0

## 0.5.0

### Patch Changes

- 5f80a08: Fabric's text styles now take the theme's font everywhere, finishing the `typography.fontFamily` fix.

  - **theme:** New `textVariantStyle(theme, name)`, which returns a `textVariant` text style with the theme's font: the heading font for display, page title and heading styles, and the body font for the rest. Use it instead of spreading `textVariant`.
  - **primitives:** `FabricText` uses `textVariantStyle`.
  - **components:** Alerts and information bars, tabs, tooltips, steppers, checkbox, radio and switch labels, and the action bar title use `textVariantStyle`. Before, they set Fabric's font even when the theme had another.
  - **layout:** The top bar's badge count uses `textVariantStyle`.

  With Fabric's default theme nothing changes.

- 41b506b: `typography.fontFamily` in `createFabricTheme` now changes the font everywhere. Before, Fabric set its own font on every text variant and in several components, so the option changed almost nothing.

  - **theme:** Your font now applies to every text variant you don't set a font for yourself. Buttons and dialogs read the theme's font.
  - **primitives:** `FabricText`'s `textVariant` styles use the theme's font: the heading font (`h6`) for the display, page title and heading styles, and the body font for the others.
  - **components:** Avatars, card headers, card rows, menus, button menus and `FabricListItemSimple` use the theme's font.

  With Fabric's default theme nothing changes.

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
  - @fabric-kit/primitives@0.5.0
  - @fabric-kit/hooks@0.5.0
  - @fabric-kit/icons@0.5.0

## 0.4.0

### Minor Changes

- fb85265: `FabricMenu` items take `checked`, for a menu that chooses one of several options: the item becomes a `menuitemradio` with `aria-checked`. `FabricSavedViews` uses it, so screen readers announce which view is active. Before, only a check icon showed it.

### Patch Changes

- 2bc2914: `FabricActionBar`'s edit button is now a button: it's reachable with Tab, shows on focus, and is named "Edit title" (change it with `heading.editLabel`). A heading with `onClick` is a button too, run with Enter or Space. Before, both worked only with a pointer.
- 2bc2914: Each avatar in `FabricAvatarGroup` is now named by its item's `alt`, or its `name`, for screen readers. Before, `alt` was ignored and an avatar with a custom `tooltip` was read as its initials.
- 2bc2914: A `FabricBreadcrumbs` item with `onClick` and no `href` now renders as a button, so it can be reached with Tab. Before, it was a link with no `href`, which keyboards skip.
- 2bc2914: `FabricCheckboxGroup` now has `role="group"`, so screen readers read its label and helper text when focus enters it. Before, they were set on an element with no role and weren't read.
- ad1121b: `FabricCheckboxGroup` and `FabricRadioGroup` pass `aria-label` and `aria-labelledby` to the group, so a group without a visible `label` can be named. Before, they went to the outer wrapper.
- ad1121b: `FabricMenuButton` fixes:

  - Each menu button has its own menu id. Before, every instance used `fabric-menu`, so `aria-controls` could point at the wrong menu.
  - A controlled menu opens beside its trigger. Before, opening it with `open` alone placed it in the corner of the page.
  - `tooltip` names the default icon button. Before, the tooltip sat on a wrapper `span` and the button had no name.
  - Choosing an item from `items` closes the menu, unless `open` is controlled. Before, the menu stayed open after an action, for example in `FabricBulkActionBar` and `FabricPageHeader`.

- ad1121b: `FabricPagination` fixes for keyboard and screen-reader users:

  - The current page is marked with `aria-current="page"` and stays focusable. Before, it was a disabled button.
  - The rows-per-page select is named "Rows per page" (change it with `rowsPerPageLabel`). Before, it had no name.
  - Focus stays on the button you pressed after a page change. Before, the page buttons were recreated on every change and focus was lost.

- ad1121b: - `FabricProgressChip` now announces every change of state. Before, only `loading` was announced, so screen readers missed "Saved" and "Save failed".
  - `FabricListItemSimple` marks the selected item with `aria-current`, and each row is now a list item. Before, the selection was only visual, and the buttons sat directly in the list.
- 3f2dfa6: `FabricTextField` with `search` is now a search landmark (`role="search"`), and its input has a name: the `label`, or the placeholder when there's no label. Before, it had no name of its own, only placeholder text. Pass `slotProps.htmlInput["aria-label"]` to name it yourself.

  `FabricSnackbar`'s icon now follows `alertProps.color`, as its colors do. Before, `color` changed the colors but kept the `severity`'s icon.

  `FabricFilterBar` turns off the inner landmark, because the bar is already one.

- 3f2dfa6: `FabricStepper` marks the active step with `aria-current="step"`, so screen readers announce which step is current. Before, only the icon showed it.
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
  - @fabric-kit/primitives@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/hooks@0.4.0
  - @fabric-kit/icons@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Minor Changes

- 5e2aad5: **Breaking:** rename `CheckboxGroup` to `FabricCheckboxGroup`, and `CheckboxGroupProps` to `FabricCheckboxGroupProps`. Every public component now has the `Fabric` prefix.
- 5e2aad5: **Labels now show as written.** Buttons, menus, alerts, the action bar, steppers, tabs and dialog titles no longer apply `text-transform: capitalize`, which turned "Send to iPhone" into "Send To IPhone". Write labels in the case you want them shown; Fabric's examples use sentence case ("Invite member").
- 8c68853: **Migrating to 0.3.0.** Every Fabric package is now 0.3.0, and they share one version from here on. A Fabric package exports only what Fabric defines: MUI names come from MUI, and every component has the `Fabric` prefix. Labels show as written; Fabric no longer capitalizes them.

  | Removed or renamed                                                                                                                                                                       | Package it was in | Use instead                                                                                                                                       |
  | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Everything from `@mui/material` and `@mui/material/styles` (`Box`, `Popover`, `styled`, `useTheme`, …)                                                                                   | `components`      | `@mui/material`, `@mui/material/styles`                                                                                                           |
  | `FabricBox`, `FabricList`, `FabricListItemText`, `FabricListItemAvatar`, `FabricRawListItem`, `FabricRawRadioGroup`, `FabricFormGroup`, `FabricFormControlLabel`, `FabricInputAdornment` | `components`      | `Box`, `List`, `ListItemText`, `ListItemAvatar`, `ListItem`, `RadioGroup`, `FormGroup`, `FormControlLabel`, `InputAdornment` from `@mui/material` |
  | `FabricTimeline`, `FabricTimelineConnector`, `FabricTimelineContent`, `FabricTimelineDot`, `FabricTimelineItem`, `FabricTimelineSeparator`                                               | `components`      | `Timeline*` from `@mui/lab`                                                                                                                       |
  | `DatePicker`, `TimePicker`, `LocalizationProvider`, `FabricLocalizationProvider`, `AdapterDayjs`                                                                                         | `components`      | `@mui/x-date-pickers` (`AdapterDayjs` from `@mui/x-date-pickers/AdapterDayjs`)                                                                    |
  | `FabricDatePicker`, `FabricDateRangePicker`, `FabricTimePicker` and their types                                                                                                          | `components`      | `@fabric-kit/date-picker`                                                                                                                         |
  | `FabricGrid`, `FabricGridProps`, `FabricGridDirection`, `FabricGridOffset`, `FabricGridSize`, `FabricGridSpacing`, `FabricGridWrap`                                                      | `components`      | `Grid` and its types from `@mui/material/Grid`, or `FabricGrid` from `@fabric-kit/primitives` for a CSS grid                                      |
  | `FabricDivider`, `FabricDividerProps`                                                                                                                                                    | `components`      | `FabricDivider` from `@fabric-kit/primitives`                                                                                                     |
  | `CheckboxGroup`, `CheckboxGroupProps`                                                                                                                                                    | `components`      | `FabricCheckboxGroup`, `FabricCheckboxGroupProps`                                                                                                 |
  | Everything from `@mui/x-data-grid` (`GridColDef`, `useGridApiRef`, …)                                                                                                                    | `datagrid`        | `@mui/x-data-grid`                                                                                                                                |
  | Everything from `@mui/x-charts` (`ChartsContainer`, …)                                                                                                                                   | `charts`          | `@mui/x-charts`                                                                                                                                   |
  | Everything from `@mui/x-date-pickers`, and `AdapterDayjs`                                                                                                                                | `date-picker`     | `@mui/x-date-pickers`                                                                                                                             |
  | Everything from `@mui/x-tree-view`, and `SimpleTreeView`, `TreeItem` and their props types                                                                                               | `tree-view`       | `@mui/x-tree-view`                                                                                                                                |
  | `ThemeProvider`                                                                                                                                                                          | `theme`           | `FabricDesignSystemProvider`, or `ThemeProvider` from `@mui/material/styles` with Fabric's `theme`                                                |
  | `DesignSystemProvider`, `DesignSystemProviderProps`, `ThemeModeSwitcher`                                                                                                                 | `theme`           | `FabricDesignSystemProvider`, `FabricDesignSystemProviderProps`, `FabricThemeModeSwitcher`                                                        |
  | `Show`, `Hide`, `ShowProps`, `HideProps`                                                                                                                                                 | `primitives`      | `FabricShow`, `FabricHide`, `FabricShowProps`, `FabricHideProps`                                                                                  |
  | `spacingScale`                                                                                                                                                                           | `primitives`      | `spacing` from `@fabric-kit/design-tokens`                                                                                                        |

  The one re-export kept is `zodResolver` in `@fabric-kit/forms`, from `@hookform/resolvers/zod`, so a form schema needs one import fewer.

  **Dependencies.** `@fabric-kit/components` no longer needs `@mui/lab` or `@mui/x-date-pickers`. Keep `@mui/lab` if you use `@fabric-kit/versioning` or MUI's timeline, and `@mui/x-date-pickers` if you use `@fabric-kit/date-picker` or `@fabric-kit/forms`.

  **Labels.** Buttons, menus, tabs, steppers, alerts, the action bar, dialog titles, the sidebar, the user menu and the canvas builder show labels as you write them. Text that relied on the capitalization ("invite member") now shows in lower case; write it in the case you want ("Invite member").

- 87c124f: **Breaking:** remove the MUI components exported under `Fabric` names, and the plain MUI date-picker exports. A `Fabric` name now always means a Fabric component. Import these from MUI instead:

  | Removed                                                                                                                                                                                  | Import from MUI                                                                                                                                   |
  | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `FabricBox`, `FabricList`, `FabricListItemText`, `FabricListItemAvatar`, `FabricRawListItem`, `FabricRawRadioGroup`, `FabricFormGroup`, `FabricFormControlLabel`, `FabricInputAdornment` | `Box`, `List`, `ListItemText`, `ListItemAvatar`, `ListItem`, `RadioGroup`, `FormGroup`, `FormControlLabel`, `InputAdornment` from `@mui/material` |
  | `FabricTimeline`, `FabricTimelineConnector`, `FabricTimelineContent`, `FabricTimelineDot`, `FabricTimelineItem`, `FabricTimelineSeparator`                                               | `Timeline`, `TimelineConnector`, `TimelineContent`, `TimelineDot`, `TimelineItem`, `TimelineSeparator` from `@mui/lab`                            |
  | `DatePicker`, `TimePicker`, `LocalizationProvider`, `FabricLocalizationProvider`                                                                                                         | `@mui/x-date-pickers`                                                                                                                             |
  | `AdapterDayjs`                                                                                                                                                                           | `@mui/x-date-pickers/AdapterDayjs`                                                                                                                |

  `@fabric-kit/components` no longer needs `@mui/lab`; remove it from your app unless you use the timeline or `@fabric-kit/versioning`. `FabricDatePicker` and the other Fabric pickers set up their own `LocalizationProvider`, so they need no change.

  `@fabric-kit/components` also stops re-exporting the Fabric pickers: import `FabricDatePicker`, `FabricDateRangePicker`, `FabricTimePicker` and their types from `@fabric-kit/date-picker`. Components no longer depends on `@fabric-kit/date-picker`, so the core install no longer needs `@mui/x-date-pickers`; install it with `@fabric-kit/date-picker` or `@fabric-kit/forms`.

  The `FabricGridDirection`, `FabricGridOffset`, `FabricGridSize`, `FabricGridSpacing` and `FabricGridWrap` types are removed too; import `GridDirection`, `GridOffset`, `GridSize`, `GridSpacing` and `GridWrap` from `@mui/material/Grid`.

- 086ab1f: **Breaking:** `@fabric-kit/components` no longer re-exports `@mui/material` and `@mui/material/styles`. Import MUI components, hooks and helpers from MUI, which is already a peer dependency: `import { Box, Popover } from "@mui/material"` and `import { styled, useTheme } from "@mui/material/styles"`. Fabric's own exports are unchanged.
- 4cf7cd8: **Breaking:** remove `FabricGrid` and `FabricDivider` (and their props types) from `@fabric-kit/components`. They passed everything to MUI's `Grid` and `Divider`, and `@fabric-kit/primitives` exports its own `FabricGrid` and `FabricDivider` under the same names. Use `FabricDivider` from `@fabric-kit/primitives` (it takes every MUI `Divider` prop, plus `spacing`). For MUI's 12-column layout, use `Grid` from `@mui/material/Grid`; for a CSS grid, use `FabricGrid` from `@fabric-kit/primitives`.

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [87c124f]
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/primitives@0.3.0
  - @fabric-kit/design-tokens@0.3.0
  - @fabric-kit/hooks@0.3.0
  - @fabric-kit/icons@0.3.0

## 0.2.3

### Patch Changes

- 47d4794: FabricDialog's `<h2>` now holds only the title. The subtitle and close button used to sit inside it, so screen readers read them as part of the heading and of the dialog's name.
- Updated dependencies [535a6d7]
  - @fabric-kit/theme@0.2.3

## 0.2.2

### Patch Changes

- 50723ba: `FabricButton` keeps its label for screen readers while `loading`, and sets `aria-busy`. Before, the spinner replaced the label, so a loading button had no accessible name.
- Updated dependencies [613457a]
  - @fabric-kit/design-tokens@0.2.2
  - @fabric-kit/theme@0.2.2

## 0.2.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/date-picker@0.2.1
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/hooks@0.1.1
  - @fabric-kit/icons@0.1.1
  - @fabric-kit/primitives@0.1.2
  - @fabric-kit/theme@0.2.1

## 0.2.0

### Minor Changes

- f74032f: Add `useConfirm` and `useToast`.

  - `useConfirm()` returns `confirm(options)`, which opens a confirmation dialog and resolves to `true` or `false`. It supports destructive actions (`danger`), type-to-confirm and queued requests. Mount `FabricConfirmProvider` once.
  - `useToast()` returns `toast(options)` with `success`, `info`, `warning`, `error` and `dismiss` helpers. Toasts queue, show one at a time and can carry an Undo-style action. Mount `FabricToastProvider` once.
  - Fix: FabricSnackbar's close button now reports `escapeKeyDown` instead of `clickaway`, so handlers that ignore click-away (as the docs recommend) close on the X.

- f74032f: Add `FabricEmptyState` for empty lists, searches with no results, first-run screens and failed loads. It has `empty`, `no-results` and `error` variants with default icons, a custom `illustration` slot, up to two actions, and `sm` and `md` sizes.
- 1b36102: New components for record pages:

  - `FabricStatus`: a colored status dot with a label, with an optional pulse for work in progress.
  - `FabricRelativeTime`: "3 minutes ago" in a `<time>` element that updates itself, with the exact time on hover and focus.
  - `FabricKeyValueList`: label and value pairs in one or two columns, side by side or stacked, with copyable values, hints and an empty-value placeholder.
  - `FabricActivityFeed`: who did what and when, grouped by day, with icon markers, content blocks, loading, empty and "Show more" states.
  - `FabricComments` and `FabricCommentComposer`: comment threads with one level of replies, @mentions, editing and deleting your own comments, and ⌘/Ctrl+Enter to post. `parseMentions`, `getMentionedIds`, `mentionsToDisplay` and `displayToMentions` work with the stored `@[Name](id)` format.

- df29424: Add form inputs: `FabricNumberField` (stepping, limits, currency, percent and unit formatting), `FabricPasswordField` (show/hide and a strength meter), `FabricOtpField` (one-time codes with paste and auto-advance), `FabricPhoneField` (country picker, E.164 value), `FabricTagInput` and `FabricFileUpload` with `useFileUpload` (drop zone, progress, retry, remove). Add `useMaybeConfirm`. Checkbox, radio and switch labels now show as written instead of capitalizing every word.
- 213d543: Add `FabricMeter` for quotas ("8 of 10 seats", turning amber and red as it fills) and progress, with `meterState` and `meterValueText` helpers.

### Patch Changes

- 297ae9c: Brand themes now reach more of Fabric:

  - Tabs, accordions, steppers, cards, icon buttons, tooltips, the action bar, the data grid and the date pickers read text, background and divider colors from the theme instead of Fabric's fixed values, so a `createFabricTheme` brand's neutrals apply to them. Fabric's own look is unchanged.
  - `palette.appShell` and `palette.datagrid` overrides accept a partial object, so you can set only the colors you change.

- f74032f: Add `palette.control` for the neutral colors of form and navigation controls: field labels, tab text, input underlines and disabled tabs. `createFabricTheme` derives them from your `text` and `divider` colors, so a brand's neutrals now reach text fields, tabs, checkbox and radio labels, card labels, accordions and the date pickers. Set `palette.control` keys to override them. Fabric's own look is unchanged.
- 886a6a6: Fix screen-reader-only text that was as wide as its container (`width: 1` in `sx` means 100%), which made pages scroll sideways. Affected `FabricStatCard`, chart table views, `FabricMeter`, `FabricFileUpload`, `FabricBulkActionBar` and `FabricWizard`.
- 886a6a6: `FabricToggleButtonGroup`'s track now uses the theme's divider color, so it follows your brand instead of always showing Fabric's warm gray.
- cee30e7: Fixes from a visual audit of Storybook:

  - Theme: chip colors now switch with dark mode through CSS custom properties, so an `sx` background or color on a chip is no longer overridden in dark mode.
  - Components and date-picker: re-export MUI's `AdapterDayjs` instead of `AdapterMoment`. The moment adapter needs the `moment` package, which Fabric doesn't install, so importing the package barrel could fail to resolve `moment`. The `FabricAdapterMoment`, `FabricMomentDatePicker` and `FabricMomentTimePicker` aliases are removed; import `AdapterMoment` from `@mui/x-date-pickers/AdapterMoment` if you use moment.
  - Theme: outlined fields without a label no longer show a small gap in their top border.
  - Layout: the sidebar's "Close menu" button no longer clips its icon and label, and the workspace selector is a keyboard-accessible button with its arrow beside the name.

- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [df29424]
- Updated dependencies [df29424]
- Updated dependencies [213d543]
- Updated dependencies [1b36102]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/hooks@0.1.0
  - @fabric-kit/date-picker@0.2.0
  - @fabric-kit/design-tokens@0.2.0
  - @fabric-kit/primitives@0.1.1
