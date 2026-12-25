# @fabric-kit/primitives

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/design-tokens@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [18ca0de]
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/design-tokens@0.6.0

## 0.5.0

### Patch Changes

- 5f80a08: Fabric's text styles now take the theme's font everywhere, finishing the `typography.fontFamily` fix.

  - **theme:** New `textVariantStyle(theme, name)`, which returns a `textVariant` text style with the theme's font: the heading font for display, page title and heading styles, and the body font for the rest. Use it instead of spreading `textVariant`.
  - **primitives:** `FabricText` uses `textVariantStyle`.
  - **components:** Alerts and information bars, tabs, tooltips, steppers, checkbox, radio and switch labels, and the action bar title use `textVariantStyle`. Before, they set Fabric's font even when the theme had another.
  - **layout:** The top bar's badge count uses `textVariantStyle`.

  With Fabric's default theme nothing changes.

- 41b506b: `typography.fontFamily` in `createFabricTheme` now changes the font everywhere. Before, Fabric set its own font on every text variant and in several components, so the option changed almost nothing.

  - **theme:** Your font now applies to every text variant you don't set a font for yourself. Buttons and dialogs read the theme's font.
  - **primitives:** `FabricText`'s `textVariant` styles use the theme's font: the heading font (`h6`) for the display, page title and heading styles, and the body font for the others.
  - **components:** Avatars, card headers, card rows, menus, button menus and `FabricListItemSimple` use the theme's font.

  With Fabric's default theme nothing changes.

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0

## 0.4.0

### Patch Changes

- 2bc2914: `FabricSurface variant="secondary"` now looks different from `primary`: the page's background tint with no shadow, unless `elevation` is set. Before, the variant was accepted but ignored.
- 2bc2914: `FabricShow` and `FabricHide` with both `above` and `below` now treat `below` as they do on its own: up to, not including, that breakpoint. `<FabricShow above="sm" below="lg">` shows from `sm` to just under `lg`; before, it also showed at `lg`.
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Minor Changes

- 4cf7cd8: **Breaking:** rename `Show` and `Hide` to `FabricShow` and `FabricHide`, and `ShowProps` and `HideProps` to `FabricShowProps` and `FabricHideProps`.
- 87c124f: **Breaking:** remove `spacingScale`. It was `spacing` from `@fabric-kit/design-tokens` under another name; import that instead.

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/design-tokens@0.3.0

## 0.1.2

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/theme@0.2.1

## 0.1.1

### Patch Changes

- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [213d543]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/design-tokens@0.2.0
