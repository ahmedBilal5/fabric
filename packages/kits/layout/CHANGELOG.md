# @fabric-kit/layout

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/components@0.8.0
  - @fabric-kit/primitives@0.8.0
  - @fabric-kit/icons@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/components@0.7.1
- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/icons@0.7.1
- @fabric-kit/primitives@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/components@0.7.0
  - @fabric-kit/primitives@0.7.0
  - @fabric-kit/icons@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/components@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/icons@0.6.1
  - @fabric-kit/primitives@0.6.1

## 0.6.0

### Patch Changes

- 18ca0de: Corners follow the theme's `shape.borderRadius`. With the default base of 4px they look the same as before.
- Updated dependencies [18ca0de]
- Updated dependencies [18ca0de]
  - @fabric-kit/components@0.6.0
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/primitives@0.6.0
  - @fabric-kit/design-tokens@0.6.0
  - @fabric-kit/icons@0.6.0

## 0.5.0

### Patch Changes

- 9b1f01a: `FabricAppShell`'s `sidebarProps` no longer requires `open` and `onToggle`. The shell keeps the sidebar's state (or takes `sidebarOpen` and `onSidebarOpenChange`) and ignored both, so apps had to pass placeholders. Passing them still compiles.
- 5f80a08: Fabric's text styles now take the theme's font everywhere, finishing the `typography.fontFamily` fix.

  - **theme:** New `textVariantStyle(theme, name)`, which returns a `textVariant` text style with the theme's font: the heading font for display, page title and heading styles, and the body font for the rest. Use it instead of spreading `textVariant`.
  - **primitives:** `FabricText` uses `textVariantStyle`.
  - **components:** Alerts and information bars, tabs, tooltips, steppers, checkbox, radio and switch labels, and the action bar title use `textVariantStyle`. Before, they set Fabric's font even when the theme had another.
  - **layout:** The top bar's badge count uses `textVariantStyle`.

  With Fabric's default theme nothing changes.

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
  - @fabric-kit/primitives@0.5.0
  - @fabric-kit/components@0.5.0
  - @fabric-kit/icons@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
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
  - @fabric-kit/primitives@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/icons@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Minor Changes

- 5e2aad5: **Labels now show as written.** The sidebar, the user menu and the canvas builder (handles, edge labels and the workspace top bar) no longer capitalise their text. `FabricCanvasEdge` no longer upper-cases the first letter of `data.label` either. Write labels in the case you want them shown; the "success" and "error" tones still match in any case.

  Fabric's own labels now use sentence case: "View profile" and "Sign out" in the user menu, "Close menu" in the sidebar, "Mark all as read", "Sort by unread", "Sort by date" and "View all notifications" in the notification drawer, and "Edit mode" and "Read only" in the canvas workspace top bar.

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [5e2aad5]
- Updated dependencies [8c68853]
- Updated dependencies [87c124f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [87c124f]
  - @fabric-kit/components@0.3.0
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/primitives@0.3.0
  - @fabric-kit/design-tokens@0.3.0
  - @fabric-kit/icons@0.3.0

## 0.2.2

### Patch Changes

- 6b11a4d: The README links to the kit's page on the docs site.
- Updated dependencies [50723ba]
- Updated dependencies [613457a]
  - @fabric-kit/components@0.2.2
  - @fabric-kit/design-tokens@0.2.2
  - @fabric-kit/theme@0.2.2

## 0.2.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/components@0.2.1
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/icons@0.1.1
  - @fabric-kit/primitives@0.1.2
  - @fabric-kit/theme@0.2.1

## 0.2.0

### Minor Changes

- f74032f: Add `FabricPageHeader`: breadcrumbs or a back button, the title with a status, a description and a meta line, page actions with an overflow menu, and optional tabs. Actions wrap under the title on narrow screens, and `sticky` keeps the header in view.

### Patch Changes

- ffd9348: `FabricAppShell`: a banner in `bannerSlot` now spans the full width and truncates a long message, instead of shrinking to its text or overflowing on phones.
- 886a6a6: Mark the package as free of side effects, so bundlers drop the parts of it an app doesn't use.
- cee30e7: Fixes from a visual audit of Storybook:

  - Theme: chip colors now switch with dark mode through CSS custom properties, so an `sx` background or color on a chip is no longer overridden in dark mode.
  - Components and date-picker: re-export MUI's `AdapterDayjs` instead of `AdapterMoment`. The moment adapter needs the `moment` package, which Fabric doesn't install, so importing the package barrel could fail to resolve `moment`. The `FabricAdapterMoment`, `FabricMomentDatePicker` and `FabricMomentTimePicker` aliases are removed; import `AdapterMoment` from `@mui/x-date-pickers/AdapterMoment` if you use moment.
  - Theme: outlined fields without a label no longer show a small gap in their top border.
  - Layout: the sidebar's "Close menu" button no longer clips its icon and label, and the workspace selector is a keyboard-accessible button with its arrow beside the name.

- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [1b36102]
- Updated dependencies [df29424]
- Updated dependencies [213d543]
- Updated dependencies [213d543]
- Updated dependencies [886a6a6]
- Updated dependencies [886a6a6]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/components@0.2.0
  - @fabric-kit/design-tokens@0.2.0
  - @fabric-kit/primitives@0.1.1
