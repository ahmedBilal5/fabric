<p align="center">
  <img src=".storybook/static/fabric-logo.svg" alt="Fabric" height="48" />
</p>

<p align="center">
  <strong>MUI, with the app already built.</strong><br />
  A free, open-source design system and set of app kits on top of <a href="https://mui.com">MUI</a>.
</p>

<p align="center">
  <a href="https://ahmedbilal5.github.io/fabric/">Website</a> ·
  <a href="https://ahmedbilal5.github.io/fabric/docs/">Documentation</a> ·
  <a href="https://ahmedbilal5.github.io/fabric/docs/foundations/installation/">Installation</a> ·
  <a href="https://ahmedbilal5.github.io/fabric/storybook/">Storybook</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <img src=".github/assets/fabric-site.png" alt="The Fabric website: a live analytics dashboard built with Fabric components" width="900" />
</p>

---

Fabric gives your React app a warm, consistent look and the screens most products need, without giving up anything MUI offers:

- **A theme** with light and dark modes, built from design tokens, plus `createFabricTheme` to make it your brand.
- **Components**: MUI components with better defaults and the props you end up adding anyway (button loading and menus, data-driven selects, dialogs with actions, status tags).
- **Data controls**: the free, MIT-licensed MUI X data grid, date pickers and tree view, styled to match.
- **Kits for whole features**: an app shell, a search palette, a streaming AI assistant, version history and a workflow canvas. Kits take async functions, so they work with any backend.
- **3,300+ icons** from Material Symbols, plus every `@mui/icons-material` name.

Everything is MIT licensed. Fabric uses only free MUI packages, so you never need an MUI X license key.

## Quick start

Start a new app with the theme, the app shell and a dashboard, list, detail, form and settings page:

```bash
npm create @fabric-kit/app@latest my-app
```

Or add Fabric to an existing app:

```bash
pnpm add @fabric-kit/theme @fabric-kit/components @fabric-kit/icons \
  @mui/material @mui/icons-material \
  @emotion/react @emotion/styled @fontsource/geist @fontsource/geist-mono
```

```tsx
import "@fontsource/geist/400.css";
import "@fontsource/geist/600.css";
import { FabricDesignSystemProvider } from "@fabric-kit/theme";
import { FabricButton } from "@fabric-kit/components";

export function App() {
  return (
    <FabricDesignSystemProvider>
      <FabricButton variant="contained">Get started</FabricButton>
    </FabricDesignSystemProvider>
  );
}
```

The [installation guide](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/) covers Next.js, dark mode, fonts and troubleshooting.

## Packages

| Package                                                               | What it is                                                           |
| --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`@fabric-kit/design-tokens`](packages/design-tokens)                 | Color, type, spacing, radii, shadows and motion as plain values.     |
| [`@fabric-kit/theme`](packages/theme)                                 | The MUI theme, `FabricDesignSystemProvider` and `createFabricTheme`. |
| [`@fabric-kit/primitives`](packages/primitives)                       | Flex, Stack, Inline, Grid, Text and Surface.                         |
| [`@fabric-kit/icons`](packages/icons)                                 | Tree-shakeable Material Symbols icons.                               |
| [`@fabric-kit/hooks`](packages/hooks)                                 | React hooks and locale-aware formatting helpers.                     |
| [`@fabric-kit/components`](packages/components)                       | MUI components with Fabric defaults and extra props.                 |
| [`@fabric-kit/forms`](packages/forms)                                 | Form bindings for every input, form layout and a wizard.             |
| [`@fabric-kit/datagrid`](packages/advanced-components/datagrid)       | The data grid, styled, with bulk actions and saved views.            |
| [`@fabric-kit/date-picker`](packages/advanced-components/date-picker) | Date, time and date-range pickers.                                   |
| [`@fabric-kit/charts`](packages/advanced-components/charts)           | Themed charts, sparklines, chart cards and stat cards.               |
| [`@fabric-kit/tree-view`](packages/advanced-components/tree-view)     | The free MUI X tree view, styled.                                    |
| [`@fabric-kit/layout`](packages/kits/layout)                          | App shell, sidebar, top bar, banner, footer and notifications.       |
| [`@fabric-kit/global-search`](packages/kits/global-search)            | A grouped search palette and a results page.                         |
| [`@fabric-kit/chatbot`](packages/kits/chatbot)                        | A streaming assistant panel for any backend.                         |
| [`@fabric-kit/versioning`](packages/kits/versioning)                  | A version history drawer.                                            |
| [`@fabric-kit/canvas-builder`](packages/kits/canvas-builder)          | A node-based workflow canvas on React Flow.                          |
| [`@fabric-kit/patterns`](packages/patterns)                           | Whole pages: list, detail, form, settings, dashboard and system.     |
| [`@fabric-kit/create-app`](packages/create-app)                       | A starter: `npm create @fabric-kit/app@latest`.                      |

## Example app

[`apps/admin`](apps/admin) is a complete admin app built only from Fabric: a dashboard, a customer list, detail and edit pages, and settings, over mock data. [Try it live](https://ahmedbilal5.github.io/fabric/admin/).

## Development

Requires Node 22 and pnpm 9.

```bash
pnpm install
pnpm build        # build every package
pnpm storybook    # docs at http://localhost:6007
pnpm site:dev     # the landing page
pnpm admin:dev    # the example admin app
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and [CLAUDE.md](CLAUDE.md) for the architecture rules.

## License

[MIT](LICENSE). Icons are derived from Google's Material Symbols (Apache 2.0); see [`packages/icons/NOTICE`](packages/icons/NOTICE). Fabric is not affiliated with MUI.
