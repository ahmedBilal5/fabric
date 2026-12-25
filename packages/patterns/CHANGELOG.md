# @fabric-kit/patterns

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/datagrid@0.8.0
  - @fabric-kit/date-picker@0.8.0
  - @fabric-kit/components@0.8.0
  - @fabric-kit/forms@0.8.0
  - @fabric-kit/layout@0.8.0
  - @fabric-kit/primitives@0.8.0
  - @fabric-kit/icons@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/components@0.7.1
- @fabric-kit/datagrid@0.7.1
- @fabric-kit/date-picker@0.7.1
- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/forms@0.7.1
- @fabric-kit/icons@0.7.1
- @fabric-kit/layout@0.7.1
- @fabric-kit/primitives@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/datagrid@0.7.0
  - @fabric-kit/date-picker@0.7.0
  - @fabric-kit/components@0.7.0
  - @fabric-kit/forms@0.7.0
  - @fabric-kit/layout@0.7.0
  - @fabric-kit/primitives@0.7.0
  - @fabric-kit/icons@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/forms@0.6.1
  - @fabric-kit/components@0.6.1
  - @fabric-kit/datagrid@0.6.1
  - @fabric-kit/date-picker@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/icons@0.6.1
  - @fabric-kit/layout@0.6.1
  - @fabric-kit/primitives@0.6.1

## 0.6.0

### Patch Changes

- 18ca0de: Corners follow the theme's `shape.borderRadius`. With the default base of 4px they look the same as before.
- Updated dependencies [18ca0de]
- Updated dependencies [18ca0de]
  - @fabric-kit/components@0.6.0
  - @fabric-kit/datagrid@0.6.0
  - @fabric-kit/forms@0.6.0
  - @fabric-kit/layout@0.6.0
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/date-picker@0.6.0
  - @fabric-kit/primitives@0.6.0
  - @fabric-kit/design-tokens@0.6.0
  - @fabric-kit/icons@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies [9b1f01a]
- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/layout@0.5.0
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
  - @fabric-kit/primitives@0.5.0
  - @fabric-kit/components@0.5.0
  - @fabric-kit/forms@0.5.0
  - @fabric-kit/datagrid@0.5.0
  - @fabric-kit/date-picker@0.5.0
  - @fabric-kit/icons@0.5.0

## 0.4.0

### Patch Changes

- 3f2dfa6: `FabricTextField` with `search` is now a search landmark (`role="search"`), and its input has a name: the `label`, or the placeholder when there's no label. Before, it had no name of its own, only placeholder text. Pass `slotProps.htmlInput["aria-label"]` to name it yourself.

  `FabricSnackbar`'s icon now follows `alertProps.color`, as its colors do. Before, `color` changed the colors but kept the `severity`'s icon.

  `FabricFilterBar` turns off the inner landmark, because the bar is already one.

- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [fb85265]
- Updated dependencies [fb85265]
- Updated dependencies [ad1121b]
- Updated dependencies [ad1121b]
- Updated dependencies [fb85265]
- Updated dependencies [ad1121b]
- Updated dependencies [ad1121b]
- Updated dependencies [3f2dfa6]
- Updated dependencies [3f2dfa6]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
  - @fabric-kit/components@0.4.0
  - @fabric-kit/datagrid@0.4.0
  - @fabric-kit/date-picker@0.4.0
  - @fabric-kit/primitives@0.4.0
  - @fabric-kit/forms@0.4.0
  - @fabric-kit/layout@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/icons@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [87c124f]
- Updated dependencies [5e2aad5]
- Updated dependencies [5e2aad5]
- Updated dependencies [8c68853]
- Updated dependencies [87c124f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [87c124f]
  - @fabric-kit/components@0.3.0
  - @fabric-kit/forms@0.3.0
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/layout@0.3.0
  - @fabric-kit/datagrid@0.3.0
  - @fabric-kit/date-picker@0.3.0
  - @fabric-kit/primitives@0.3.0
  - @fabric-kit/design-tokens@0.3.0
  - @fabric-kit/icons@0.3.0

## 0.1.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/datagrid@0.2.1
  - @fabric-kit/date-picker@0.2.1
  - @fabric-kit/components@0.2.1
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/forms@0.1.1
  - @fabric-kit/icons@0.1.1
  - @fabric-kit/layout@0.2.1
  - @fabric-kit/primitives@0.1.2
  - @fabric-kit/theme@0.2.1

## 0.1.0

### Minor Changes

- f74032f: New package: `@fabric-kit/patterns`, for whole pages built from Fabric components and kits. It starts with `FabricSystemPage`: not-found (404), forbidden (403), no-access, server-error (500) and maintenance pages with default copy and actions (go home, go back, try again, request access), an error reference line, and full-viewport or in-container layout.
- 1b36102: - `FabricFilterBar`: search, single- and multi-choice filter menus, "Clear all" and a live result count.
  - `useFilterParams`, `filtersToSearchParams` and `filtersFromSearchParams`: keep search and filters in the URL, with the browser's address bar or your router.
  - `FabricListPage`: page header, filter bar, data grid, bulk actions, CSV export, and empty, no-results, loading and error states.
  - `FabricDetailPage`: header with status and actions, key-value summary, tabbed sections and a side panel that moves below the content on small screens.
- df29424: Add `FabricFormPage` (create and edit pages with view and edit modes, a sticky Save bar and an unsaved-changes warning) and `FabricSettingsPage` with `FabricSettingsGroup` and `FabricSettingsRow`.
- 213d543: Add `FabricDashboardPage`, `FabricDashboardGrid` and `FabricDashboardItem`: a page header, one date-range filter row and a responsive widget grid.

### Patch Changes

- ffd9348: Update the package description: the list, detail, form, settings and dashboard pages have shipped.
- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [ffd9348]
- Updated dependencies [886a6a6]
- Updated dependencies [f74032f]
- Updated dependencies [1b36102]
- Updated dependencies [1b36102]
- Updated dependencies [df29424]
- Updated dependencies [df29424]
- Updated dependencies [df29424]
- Updated dependencies [df29424]
- Updated dependencies [df29424]
- Updated dependencies [213d543]
- Updated dependencies [213d543]
- Updated dependencies [886a6a6]
- Updated dependencies [886a6a6]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/components@0.2.0
  - @fabric-kit/layout@0.2.0
  - @fabric-kit/datagrid@0.2.0
  - @fabric-kit/date-picker@0.2.0
  - @fabric-kit/forms@0.1.0
  - @fabric-kit/design-tokens@0.2.0
  - @fabric-kit/primitives@0.1.1
