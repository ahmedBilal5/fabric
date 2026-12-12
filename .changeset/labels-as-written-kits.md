---
"@fabric-kit/layout": minor
"@fabric-kit/canvas-builder": minor
---

**Labels now show as written.** The sidebar, the user menu and the canvas builder (handles, edge labels and the workspace top bar) no longer capitalise their text. `FabricCanvasEdge` no longer upper-cases the first letter of `data.label` either. Write labels in the case you want them shown; the "success" and "error" tones still match in any case.

Fabric's own labels now use sentence case: "View profile" and "Sign out" in the user menu, "Close menu" in the sidebar, "Mark all as read", "Sort by unread", "Sort by date" and "View all notifications" in the notification drawer, and "Edit mode" and "Read only" in the canvas workspace top bar.
