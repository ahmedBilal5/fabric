---
"@fabric-kit/components": minor
---

**Breaking:** remove `FabricGrid` and `FabricDivider` (and their props types) from `@fabric-kit/components`. They passed everything to MUI's `Grid` and `Divider`, and `@fabric-kit/primitives` exports its own `FabricGrid` and `FabricDivider` under the same names. Use `FabricDivider` from `@fabric-kit/primitives` (it takes every MUI `Divider` prop, plus `spacing`). For MUI's 12-column layout, use `Grid` from `@mui/material/Grid`; for a CSS grid, use `FabricGrid` from `@fabric-kit/primitives`.
