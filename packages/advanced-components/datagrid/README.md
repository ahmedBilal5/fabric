# @fabric-kit/datagrid

The free, MIT-licensed MUI X Data Grid with Fabric styling. Import MUI X types and helpers, such as `GridColDef`, from `@mui/x-data-grid`.

Part of [Fabric](https://ahmedbilal5.github.io/fabric/), a free, open-source design system on top of MUI.

```bash
pnpm add @fabric-kit/datagrid @mui/x-data-grid @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/).

```tsx
import { FabricDatagrid } from "@fabric-kit/datagrid";
import type { GridColDef } from "@mui/x-data-grid";

const columns: GridColDef[] = [{ field: "name", headerName: "Name", flex: 1 }];

<FabricDatagrid rows={rows} columns={columns} />;
```

Documentation: [https://ahmedbilal5.github.io/fabric/docs/advanced-components/datagrid/](https://ahmedbilal5.github.io/fabric/docs/advanced-components/datagrid/)

## License

MIT
