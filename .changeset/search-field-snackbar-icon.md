---
"@fabric-kit/components": patch
"@fabric-kit/patterns": patch
---

`FabricTextField` with `search` is now a search landmark (`role="search"`), and its input has a name: the `label`, or the placeholder when there's no label. Before, it had no name of its own, only placeholder text. Pass `slotProps.htmlInput["aria-label"]` to name it yourself.

`FabricSnackbar`'s icon now follows `alertProps.color`, as its colors do. Before, `color` changed the colors but kept the `severity`'s icon.

`FabricFilterBar` turns off the inner landmark, because the bar is already one.
