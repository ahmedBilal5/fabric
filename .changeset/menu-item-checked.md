---
"@fabric-kit/components": minor
"@fabric-kit/datagrid": patch
---

`FabricMenu` items take `checked`, for a menu that chooses one of several options: the item becomes a `menuitemradio` with `aria-checked`. `FabricSavedViews` uses it, so screen readers announce which view is active. Before, only a check icon showed it.
