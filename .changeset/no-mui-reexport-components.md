---
"@fabric-kit/components": minor
---

**Breaking:** `@fabric-kit/components` no longer re-exports `@mui/material` and `@mui/material/styles`. Import MUI components, hooks and helpers from MUI, which is already a peer dependency: `import { Box, Popover } from "@mui/material"` and `import { styled, useTheme } from "@mui/material/styles"`. Fabric's own exports are unchanged.
