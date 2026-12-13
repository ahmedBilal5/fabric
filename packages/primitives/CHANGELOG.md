# @fabric-kit/primitives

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
