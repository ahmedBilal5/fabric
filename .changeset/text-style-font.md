---
"@fabric-kit/theme": minor
"@fabric-kit/primitives": patch
"@fabric-kit/components": patch
"@fabric-kit/layout": patch
---

Fabric's text styles now take the theme's font everywhere, finishing the `typography.fontFamily` fix.

- **theme:** New `textVariantStyle(theme, name)`, which returns a `textVariant` text style with the theme's font: the heading font for display, page title and heading styles, and the body font for the rest. Use it instead of spreading `textVariant`.
- **primitives:** `FabricText` uses `textVariantStyle`.
- **components:** Alerts and information bars, tabs, tooltips, steppers, checkbox, radio and switch labels, and the action bar title use `textVariantStyle`. Before, they set Fabric's font even when the theme had another.
- **layout:** The top bar's badge count uses `textVariantStyle`.

With Fabric's default theme nothing changes.
