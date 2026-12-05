---
"@fabric-kit/components": patch
---

`FabricButton` keeps its label for screen readers while `loading`, and sets `aria-busy`. Before, the spinner replaced the label, so a loading button had no accessible name.
