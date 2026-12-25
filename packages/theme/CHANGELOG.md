# @fabric-kit/theme

## 0.8.0

### Minor Changes

- 2240e60: The default theme is now a soft slate instead of plain grayscale. The primary color is slate `#334155` (`#CBD5E1` in dark mode), text is `#1E293B`, and pages are off-white (`#F8FAFC`) behind white cards, with slate grays for borders and secondary text. Dark mode uses matching slate darks. Status, label and chart colors are unchanged. To keep the 0.7 look, pass its colors to `createFabricTheme`: see [Theming](https://ahmedbilal5.github.io/fabric/docs/foundations/theming/#keep-the-neutral-look).

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/design-tokens@0.7.1

## 0.7.0

### Minor Changes

- a4f68a2: The default theme is now neutral: white backgrounds and plain grays in light mode, neutral near-black backgrounds in dark mode, and a near-black primary color (near-white in dark mode). Status colors and the chart palette don't change.

  This changes how apps on the default theme look. The warm clay look from earlier versions is now the Clay sample brand; to keep it, pass its colors to `createFabricTheme`, as shown under "Keep the Clay look" on the [Theming](https://ahmedbilal5.github.io/fabric/docs/foundations/theming/) page.

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0

## 0.6.1

### Patch Changes

- 9c0a328: Fix styles that stopped applying because MUI X 9 renamed the classes they selected. The date picker's popup and action bar take the theme's paper color in light and dark mode again, and pie chart slices have their separating outline again.
  - @fabric-kit/design-tokens@0.6.1

## 0.6.0

### Minor Changes

- 18ca0de: Add `radius`, Fabric's corner radius scale as multiples of the theme's `shape.borderRadius`, and `radiusTimes(n)` for a radius off the scale. Fabric's theme overrides use it, so `createFabricTheme({ shape: { borderRadius } })` now changes the corners of every component. At the default base of 4px the corners are unchanged.

### Patch Changes

- @fabric-kit/design-tokens@0.6.0

## 0.5.0

### Minor Changes

- 5f80a08: Fabric's text styles now take the theme's font everywhere, finishing the `typography.fontFamily` fix.

  - **theme:** New `textVariantStyle(theme, name)`, which returns a `textVariant` text style with the theme's font: the heading font for display, page title and heading styles, and the body font for the rest. Use it instead of spreading `textVariant`.
  - **primitives:** `FabricText` uses `textVariantStyle`.
  - **components:** Alerts and information bars, tabs, tooltips, steppers, checkbox, radio and switch labels, and the action bar title use `textVariantStyle`. Before, they set Fabric's font even when the theme had another.
  - **layout:** The top bar's badge count uses `textVariantStyle`.

  With Fabric's default theme nothing changes.

### Patch Changes

- 7c04dc4: Error text on the error tint now has 4.5:1 contrast in dark mode. It was 4.3:1 on Fabric's default dark surface. The new `dark.statusText` tokens give the text color for each status tint in dark mode, and the theme's `semantic.<status>.text` and the dark status chips use them.
- 41b506b: `typography.fontFamily` in `createFabricTheme` now changes the font everywhere. Before, Fabric set its own font on every text variant and in several components, so the option changed almost nothing.

  - **theme:** Your font now applies to every text variant you don't set a font for yourself. Buttons and dialogs read the theme's font.
  - **primitives:** `FabricText`'s `textVariant` styles use the theme's font: the heading font (`h6`) for the display, page title and heading styles, and the body font for the others.
  - **components:** Avatars, card headers, card rows, menus, button menus and `FabricListItemSimple` use the theme's font.

  With Fabric's default theme nothing changes.

- Updated dependencies [7c04dc4]
  - @fabric-kit/design-tokens@0.5.0

## 0.4.0

### Patch Changes

- @fabric-kit/design-tokens@0.4.0

## 0.3.0

### Minor Changes

- 5e2aad5: **Labels now show as written.** Buttons, menus, alerts, the action bar, steppers, tabs and dialog titles no longer apply `text-transform: capitalize`, which turned "Send to iPhone" into "Send To IPhone". Write labels in the case you want them shown; Fabric's examples use sentence case ("Invite member").
- 086ab1f: **Breaking:** `@fabric-kit/theme` no longer re-exports MUI's `ThemeProvider`. Use `DesignSystemProvider`, or import `ThemeProvider` from `@mui/material/styles` and pass it Fabric's `theme`.
- 4cf7cd8: **Breaking:** rename `DesignSystemProvider` to `FabricDesignSystemProvider` (and `DesignSystemProviderProps` to `FabricDesignSystemProviderProps`), and `ThemeModeSwitcher` to `FabricThemeModeSwitcher`. Every public component now has the `Fabric` prefix.

### Patch Changes

- @fabric-kit/design-tokens@0.3.0

## 0.2.3

### Patch Changes

- 535a6d7: Animations and transitions now stop for people who turn on reduced motion in their system settings. The theme sets MUI's `motion.reducedMotion` to `"system"` (MUI's default is `"never"`); pass `motion: { reducedMotion: "never" }` to `createFabricTheme` to turn it off.

## 0.2.2

### Patch Changes

- 613457a: Link to the docs site's Theming, Design tokens and Starter app pages instead of their old Storybook URLs.
- Updated dependencies [613457a]
  - @fabric-kit/design-tokens@0.2.2

## 0.2.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/design-tokens@0.2.1

## 0.2.0

### Minor Changes

- f74032f: Add `palette.control` for the neutral colors of form and navigation controls: field labels, tab text, input underlines and disabled tabs. `createFabricTheme` derives them from your `text` and `divider` colors, so a brand's neutrals now reach text fields, tabs, checkbox and radio labels, card labels, accordions and the date pickers. Set `palette.control` keys to override them. Fabric's own look is unchanged.
- 213d543: Add chart series colors: `chart.categorical` and `dark.chart.categorical` tokens, exposed as `theme.palette.chart.categorical`. Override them with `createFabricTheme`.

### Patch Changes

- 297ae9c: Brand themes now reach more of Fabric:

  - Tabs, accordions, steppers, cards, icon buttons, tooltips, the action bar, the data grid and the date pickers read text, background and divider colors from the theme instead of Fabric's fixed values, so a `createFabricTheme` brand's neutrals apply to them. Fabric's own look is unchanged.
  - `palette.appShell` and `palette.datagrid` overrides accept a partial object, so you can set only the colors you change.

- cee30e7: Fixes from a visual audit of Storybook:

  - Theme: chip colors now switch with dark mode through CSS custom properties, so an `sx` background or color on a chip is no longer overridden in dark mode.
  - Components and date-picker: re-export MUI's `AdapterDayjs` instead of `AdapterMoment`. The moment adapter needs the `moment` package, which Fabric doesn't install, so importing the package barrel could fail to resolve `moment`. The `FabricAdapterMoment`, `FabricMomentDatePicker` and `FabricMomentTimePicker` aliases are removed; import `AdapterMoment` from `@mui/x-date-pickers/AdapterMoment` if you use moment.
  - Theme: outlined fields without a label no longer show a small gap in their top border.
  - Layout: the sidebar's "Close menu" button no longer clips its icon and label, and the workspace selector is a keyboard-accessible button with its arrow beside the name.

- Updated dependencies [213d543]
  - @fabric-kit/design-tokens@0.2.0
