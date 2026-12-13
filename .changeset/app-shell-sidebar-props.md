---
"@fabric-kit/layout": patch
---

`FabricAppShell`'s `sidebarProps` no longer requires `open` and `onToggle`. The shell keeps the sidebar's state (or takes `sidebarOpen` and `onSidebarOpenChange`) and ignored both, so apps had to pass placeholders. Passing them still compiles.
