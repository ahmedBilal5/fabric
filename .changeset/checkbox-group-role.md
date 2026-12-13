---
"@fabric-kit/components": patch
---

`FabricCheckboxGroup` now has `role="group"`, so screen readers read its label and helper text when focus enters it. Before, they were set on an element with no role and weren't read.
