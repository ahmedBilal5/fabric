# @fabric-kit/theme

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
