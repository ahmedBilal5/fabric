# @fabric-kit/versioning

A version history drawer: published versions and autosaves on a timeline, with preview, rename, restore, duplicate and delete. Works with any backend.

Part of [Fabric](https://ahmedbilal5.github.io/fabric/), a free, open-source design system on top of MUI.

```bash
pnpm add @fabric-kit/versioning @mui/material @mui/lab @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/).

```tsx
import { FabricVersionHistoryDrawer } from "@fabric-kit/versioning";

<FabricVersionHistoryDrawer
  open={open}
  onClose={() => setOpen(false)}
  versions={versions} // newest first: { id, status: "published" | "draft", label?, updatedAt }
  onRestore={(version) => api.restoreVersion(version.id)}
/>;
```

Documentation: [https://ahmedbilal5.github.io/fabric/docs/kits/version-history/](https://ahmedbilal5.github.io/fabric/docs/kits/version-history/)

## License

MIT
