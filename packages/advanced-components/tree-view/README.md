# @fabric-kit/tree-view

The free MUI X Tree View with Fabric styling.

Part of [Fabric](https://ahmedbilal5.github.io/fabric/), a free, open-source design system on top of MUI.

```bash
pnpm add @fabric-kit/tree-view @mui/x-tree-view @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/).

```tsx
import { FabricTreeView } from "@fabric-kit/tree-view";

<FabricTreeView
  aria-label="Files"
  nodes={[{ id: "docs", label: "Documents", children: [{ id: "q3", label: "Q3 report.pdf" }] }]}
  defaultExpandedItems={["docs"]}
/>;
```

Documentation: [https://ahmedbilal5.github.io/fabric/docs/advanced-components/tree-view/](https://ahmedbilal5.github.io/fabric/docs/advanced-components/tree-view/)

## License

MIT
