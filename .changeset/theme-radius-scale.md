---
"@fabric-kit/theme": minor
---

Add `radius`, Fabric's corner radius scale as multiples of the theme's `shape.borderRadius`, and `radiusTimes(n)` for a radius off the scale. Fabric's theme overrides use it, so `createFabricTheme({ shape: { borderRadius } })` now changes the corners of every component. At the default base of 4px the corners are unchanged.
