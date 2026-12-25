# @fabric-kit/date-picker

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/primitives@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/primitives@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/primitives@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/primitives@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [18ca0de]
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/primitives@0.6.0
  - @fabric-kit/design-tokens@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
  - @fabric-kit/primitives@0.5.0

## 0.4.0

### Patch Changes

- fb85265: `FabricDateRangePicker`'s `helperText` now describes both fields (`aria-describedby`), so screen readers announce it. Before, it was only shown.
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
  - @fabric-kit/primitives@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Minor Changes

- 086ab1f: **Breaking:** `@fabric-kit/date-picker` no longer re-exports `@mui/x-date-pickers`. Import MUI X names from `@mui/x-date-pickers`, and `AdapterDayjs` from `@mui/x-date-pickers/AdapterDayjs`. The Fabric pickers stay in `@fabric-kit/date-picker`.

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [87c124f]
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/primitives@0.3.0
  - @fabric-kit/design-tokens@0.3.0

## 0.2.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/primitives@0.1.2
  - @fabric-kit/theme@0.2.1

## 0.2.0

### Minor Changes

- df29424: Add quick-range presets to `FabricDateRangePicker` (`presets`), with built-ins such as Last 7 days and This quarter in `dateRangePresets`, and `today` for stable tests.

### Patch Changes

- df29424: Keep date ranges within phone-width forms by stacking their endpoints on small
  screens. At wider sizes, the inputs share the available row width while preserving
  explicit picker widths.
- cee30e7: Fixes from a visual audit of Storybook:

  - Theme: chip colors now switch with dark mode through CSS custom properties, so an `sx` background or color on a chip is no longer overridden in dark mode.
  - Components and date-picker: re-export MUI's `AdapterDayjs` instead of `AdapterMoment`. The moment adapter needs the `moment` package, which Fabric doesn't install, so importing the package barrel could fail to resolve `moment`. The `FabricAdapterMoment`, `FabricMomentDatePicker` and `FabricMomentTimePicker` aliases are removed; import `AdapterMoment` from `@mui/x-date-pickers/AdapterMoment` if you use moment.
  - Theme: outlined fields without a label no longer show a small gap in their top border.
  - Layout: the sidebar's "Close menu" button no longer clips its icon and label, and the workspace selector is a keyboard-accessible button with its arrow beside the name.

- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [213d543]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/design-tokens@0.2.0
  - @fabric-kit/primitives@0.1.1
