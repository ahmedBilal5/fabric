---
"@fabric-kit/components": patch
---

A `FabricBreadcrumbs` item with `onClick` and no `href` now renders as a button, so it can be reached with Tab. Before, it was a link with no `href`, which keyboards skip.
