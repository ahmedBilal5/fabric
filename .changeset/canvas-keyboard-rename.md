---
"@fabric-kit/canvas-builder": patch
---

Rename a canvas node from the keyboard. The node toolbar has a Rename button, and `renderNodeToolbar` receives `onNodeRename` to open the label editor. Escape now cancels a rename. `FabricCanvasWorkspaceTopBar` no longer lets its items overlap at narrow widths: the title shortens with an ellipsis and the actions wrap onto another row.
