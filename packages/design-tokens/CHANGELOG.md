# @fabric-kit/design-tokens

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
