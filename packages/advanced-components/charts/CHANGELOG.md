# @fabric-kit/charts

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/components@0.8.0
  - @fabric-kit/icons@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/components@0.7.1
- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/icons@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/components@0.7.0
  - @fabric-kit/icons@0.7.0

## 0.6.1

### Patch Changes

- 9c0a328: Fix styles that stopped applying because MUI X 9 renamed the classes they selected. The date picker's popup and action bar take the theme's paper color in light and dark mode again, and pie chart slices have their separating outline again.
- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/components@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/icons@0.6.1

## 0.6.0

### Patch Changes

- 18ca0de: Corners follow the theme's `shape.borderRadius`. With the default base of 4px they look the same as before.
- Updated dependencies [18ca0de]
- Updated dependencies [18ca0de]
  - @fabric-kit/components@0.6.0
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/design-tokens@0.6.0
  - @fabric-kit/icons@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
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
  - @fabric-kit/components@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/icons@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Minor Changes

- 086ab1f: **Breaking:** `@fabric-kit/charts` no longer re-exports `@mui/x-charts`. Import MUI X Charts names, such as `ChartsContainer`, from `@mui/x-charts`. The Fabric charts, chart cards and stat cards stay in `@fabric-kit/charts`.

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [5e2aad5]
- Updated dependencies [8c68853]
- Updated dependencies [87c124f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
  - @fabric-kit/components@0.3.0
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/design-tokens@0.3.0
  - @fabric-kit/icons@0.3.0

## 0.1.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/components@0.2.1
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/icons@0.1.1
  - @fabric-kit/theme@0.2.1

## 0.1.0

### Minor Changes

- 213d543: New package: `FabricBarChart`, `FabricLineChart`, `FabricAreaChart`, `FabricPieChart` and `FabricSparkline` on the free MUI X Charts, plus `FabricChartCard` (Chart/Table switch) and `FabricStatCard` (value, change versus last period, trend). Colors follow the theme, brand and dark mode, and every chart has a table of its data for screen readers.

### Patch Changes

- 886a6a6: Fix screen-reader-only text that was as wide as its container (`width: 1` in `sx` means 100%), which made pages scroll sideways. Affected `FabricStatCard`, chart table views, `FabricMeter`, `FabricFileUpload`, `FabricBulkActionBar` and `FabricWizard`.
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
