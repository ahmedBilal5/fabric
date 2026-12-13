# @fabric-kit/datagrid

## 0.3.0

### Minor Changes

- 086ab1f: **Breaking:** `@fabric-kit/datagrid` no longer re-exports `@mui/x-data-grid`. Import MUI X names from MUI X: `import type { GridColDef } from "@mui/x-data-grid"`. `FabricDatagrid`, `FabricBulkActionBar`, `FabricSavedViews`, `useSavedViews`, `emptySelection` and `getSelectedCount` stay in `@fabric-kit/datagrid`.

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

- 1b36102: - `FabricBulkActionBar`: the bar that appears when rows are selected, with a count, actions, "Select all N", a "More actions" menu and Escape to clear. Inline or floating. `getSelectedCount` and `emptySelection` help with MUI X selection models.
  - `FabricSavedViews` and `useSavedViews`: built-in and user-saved grid views with save, save as, rename, delete and an "Edited" state, kept in memory, in `localStorage`, or on your server.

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
  - @fabric-kit/primitives@0.1.1
