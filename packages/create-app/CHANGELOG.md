# @fabric-kit/create-app

## 0.8.0

### Patch Changes

- 2240e60: The starter app's favicon uses the slate colors of the new default theme.

## 0.7.1

### Patch Changes

- 812f015: New apps get the neutral Fabric favicon, matching the neutral default theme.

## 0.7.0

## 0.6.1

## 0.6.0

## 0.5.0

## 0.4.0

## 0.3.0

## 0.1.2

### Patch Changes

- 613457a: Link to the docs site's Theming, Design tokens and Starter app pages instead of their old Storybook URLs.

## 0.1.1

### Patch Changes

- dee7da3: The starter's `vite.config.ts` now puts `@babel/runtime` in the `mui` chunk. In the shared `mui-x` chunk it made `mui` and `mui-x` import each other (a circular chunk).
- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.

## 0.1.0

### Minor Changes

- 886a6a6: New `@fabric-kit/create-app` starter. `npm create @fabric-kit/app@latest my-app` makes a Vite and TypeScript app with Fabric's theme, the app shell, and a dashboard, list, detail, form, settings and 404 page over sample data.
