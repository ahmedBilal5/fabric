---
"@fabric-kit/primitives": patch
---

`FabricShow` and `FabricHide` with both `above` and `below` now treat `below` as they do on its own: up to, not including, that breakpoint. `<FabricShow above="sm" below="lg">` shows from `sm` to just under `lg`; before, it also showed at `lg`.
