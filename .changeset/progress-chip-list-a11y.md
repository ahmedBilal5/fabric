---
"@fabric-kit/components": patch
---

- `FabricProgressChip` now announces every change of state. Before, only `loading` was announced, so screen readers missed "Saved" and "Save failed".
- `FabricListItemSimple` marks the selected item with `aria-current`, and each row is now a list item. Before, the selection was only visual, and the buttons sat directly in the list.
