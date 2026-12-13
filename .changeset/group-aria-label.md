---
"@fabric-kit/components": patch
---

`FabricCheckboxGroup` and `FabricRadioGroup` pass `aria-label` and `aria-labelledby` to the group, so a group without a visible `label` can be named. Before, they went to the outer wrapper.
