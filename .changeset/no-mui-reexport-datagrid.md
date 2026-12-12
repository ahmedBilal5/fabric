---
"@fabric-kit/datagrid": minor
---

**Breaking:** `@fabric-kit/datagrid` no longer re-exports `@mui/x-data-grid`. Import MUI X names from MUI X: `import type { GridColDef } from "@mui/x-data-grid"`. `FabricDatagrid`, `FabricBulkActionBar`, `FabricSavedViews`, `useSavedViews`, `emptySelection` and `getSelectedCount` stay in `@fabric-kit/datagrid`.
