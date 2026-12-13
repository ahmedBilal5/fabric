---
"@fabric-kit/theme": patch
"@fabric-kit/primitives": patch
"@fabric-kit/components": patch
---

`typography.fontFamily` in `createFabricTheme` now changes the font everywhere. Before, Fabric set its own font on every text variant and in several components, so the option changed almost nothing.

- **theme:** Your font now applies to every text variant you don't set a font for yourself. Buttons and dialogs read the theme's font.
- **primitives:** `FabricText`'s `textVariant` styles use the theme's font: the heading font (`h6`) for the display, page title and heading styles, and the body font for the others.
- **components:** Avatars, card headers, card rows, menus, button menus and `FabricListItemSimple` use the theme's font.

With Fabric's default theme nothing changes.
