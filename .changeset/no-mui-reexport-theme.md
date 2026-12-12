---
"@fabric-kit/theme": minor
---

**Breaking:** `@fabric-kit/theme` no longer re-exports MUI's `ThemeProvider`. Use `DesignSystemProvider`, or import `ThemeProvider` from `@mui/material/styles` and pass it Fabric's `theme`.
