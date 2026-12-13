# @fabric-kit/layout

A complete application frame: `FabricAppShell` with a collapsible sidebar, top bar, banner, footer and notification drawer.

Part of [Fabric](https://ahmedbilal5.github.io/fabric/), a free, open-source design system on top of MUI.

```bash
pnpm add @fabric-kit/layout @fabric-kit/icons @mui/icons-material @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/).

```tsx
import Home from "@fabric-kit/icons/Home";
import { FabricAppShell } from "@fabric-kit/layout";

<FabricAppShell
  sidebarProps={{
    items: [{ key: "home", label: "Home", icon: <Home />, path: "/" }],
    selectedKey: "home",
  }}
  topBarProps={{ appTitle: "Acme" }}
>
  <HomePage />
</FabricAppShell>;
```

Documentation: [https://ahmedbilal5.github.io/fabric/docs/kits/layout/](https://ahmedbilal5.github.io/fabric/docs/kits/layout/)

## License

MIT
