# @fabric-kit/design-tokens

## 0.8.0

### Minor Changes

- 2240e60: The default theme is now a soft slate instead of plain grayscale. The primary color is slate `#334155` (`#CBD5E1` in dark mode), text is `#1E293B`, and pages are off-white (`#F8FAFC`) behind white cards, with slate grays for borders and secondary text. Dark mode uses matching slate darks. Status, label and chart colors are unchanged. To keep the 0.7 look, pass its colors to `createFabricTheme`: see [Theming](https://ahmedbilal5.github.io/fabric/docs/foundations/theming/#keep-the-neutral-look).

## 0.7.1

## 0.7.0

### Minor Changes

- a4f68a2: The default theme is now neutral: white backgrounds and plain grays in light mode, neutral near-black backgrounds in dark mode, and a near-black primary color (near-white in dark mode). Status colors and the chart palette don't change.

  This changes how apps on the default theme look. The warm clay look from earlier versions is now the Clay sample brand; to keep it, pass its colors to `createFabricTheme`, as shown under "Keep the Clay look" on the [Theming](https://ahmedbilal5.github.io/fabric/docs/foundations/theming/) page.

## 0.6.1

## 0.6.0

## 0.5.0

### Patch Changes

- 7c04dc4: Error text on the error tint now has 4.5:1 contrast in dark mode. It was 4.3:1 on Fabric's default dark surface. The new `dark.statusText` tokens give the text color for each status tint in dark mode, and the theme's `semantic.<status>.text` and the dark status chips use them.

## 0.4.0

## 0.3.0

## 0.2.2

### Patch Changes

- 613457a: Link to the docs site's Theming, Design tokens and Starter app pages instead of their old Storybook URLs.

## 0.2.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.

## 0.2.0

### Minor Changes

- 213d543: Add chart series colors: `chart.categorical` and `dark.chart.categorical` tokens, exposed as `theme.palette.chart.categorical`. Override them with `createFabricTheme`.
