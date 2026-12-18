import type { Preview } from "@storybook/react-vite";
import React from "react";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/400.css";

import { CssBaseline, type Theme, ThemeProvider } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import { useDarkMode } from "storybook-dark-mode";
import { sbDarkTheme, sbLightTheme } from "./sb-themes";
import { BRAND_THEMES, brandTheme, DEFAULT_BRAND } from "./themes";

// storybook-dark-mode tags the preview <body> with `light` before it reads our
// `classTarget: "html"` setting, and never removes it. MUI's color-scheme selector
// is the `.light` / `.dark` class, so a stale `body.light` pins everything inside
// it to light colors when you switch to dark. Only <html> should carry the class.
if (typeof document !== "undefined" && document.body) {
  const stripBodyScheme = () => {
    if (document.body.classList.contains("light") || document.body.classList.contains("dark")) {
      document.body.classList.remove("light", "dark");
    }
  };
  stripBodyScheme();
  new MutationObserver(stripBodyScheme).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
}

// Bridges Storybook's `useDarkMode()` state to MUI's `useColorScheme()` so the
// dark-mode addon's toggle actually swaps the MUI CSS variables. Without this,
// MUI's CssVarsProvider fights the addon: both try to control the `.dark` class
// on <html>, and MUI wins with its default `'light'` state → pickers, text
// fields, and every palette-driven color stay stuck in light mode.
function SyncColorScheme() {
  const isDark = useDarkMode();
  const { setMode } = useColorScheme();
  React.useEffect(() => {
    setMode(isDark ? "dark" : "light");
  }, [isDark, setMode]);
  return null;
}

export const globalTypes = {
  brand: {
    description: "Sample brand theme, built with createFabricTheme",
    toolbar: {
      title: "Theme",
      icon: "paintbrush",
      items: Object.entries(BRAND_THEMES).map(([value, { title }]) => ({ value, title })),
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { brand: DEFAULT_BRAND };

export const decorators = [
  (
    Story: React.ComponentType,
    context: { globals: Record<string, unknown>; parameters: { fabricTheme?: Theme } },
  ) => {
    // A story can replace the root theme with `parameters.fabricTheme`. Use it to test theme
    // options that become CSS variables, which a nested ThemeProvider doesn't emit again.
    return (
      <ThemeProvider theme={context.parameters.fabricTheme ?? brandTheme(context.globals.brand)}>
        <CssBaseline enableColorScheme />
        <SyncColorScheme />
        <Story />
      </ThemeProvider>
    );
  },
];

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        order: [
          "Foundations",
          ["Welcome", "Installation", "Theming", "*"],
          [
            "Design Tokens",
            ["Overview", "Colors", "Typography", "Scales", "*"],
            "Theme",
            ["Overview", "*"],
            "Contribution Guidelines",
            "Responsive Design",
            "Bundle Size",
            "Known limitations",
            "*",
          ],
          "Primitives",
          [
            "FabricFlex",
            "FabricStack",
            "FabricInline",
            "FabricGrid",
            "FabricText",
            "FabricSurface",
            "FabricDivider",
            "Utilities",
            "FabricVisibility",
            "*",
          ],
          "Components",
          "Advanced Components",
          "Forms",
          ["Introduction", "Layout", "Bindings", "Wizard", "Recipes", "*"],
          "Charts",
          [
            "Introduction",
            "Chart card",
            "Bar chart",
            "Line and area charts",
            "Pie chart",
            "Sparkline",
            "Stat card",
            "*",
          ],
          "*",
          "Kits",
          [
            "Overview",
            "Layout",
            [
              "Overview",
              "FabricAppShell",
              "FabricTopBar",
              "FabricSidebar",
              "FabricPageHeader",
              "FabricBanner",
              "FabricNotificationDrawer",
              "*",
            ],
            "Global Search",
            ["Overview", "*"],
            "Chatbot",
            ["Overview", "*"],
            "Versioning",
            ["Overview", "*"],
            "Canvas Builder",
            ["FabricCanvasBuilder", ["Overview", "*"], "*"],
            "*",
          ],
          "Patterns",
          "Examples",
          ["Admin app", "Starter app", "*"],
        ],
        method: "alphabetical",
      },
    },
    backgrounds: { disable: true },
    viewport: {
      viewports: {
        ...INITIAL_VIEWPORTS,
        fabricMobile: {
          name: "Mobile (375×812)",
          styles: { width: "375px", height: "812px" },
        },
        fabricTablet: {
          name: "Tablet (900×1024)",
          styles: { width: "900px", height: "1024px" },
        },
        fabricDesktop: {
          name: "Desktop (1440×900)",
          styles: { width: "1440px", height: "900px" },
        },
        fabricWide: {
          name: "Wide (1920×1080)",
          styles: { width: "1920px", height: "1080px" },
        },
      },
    },
    darkMode: {
      dark: sbDarkTheme,
      light: sbLightTheme,
      darkClass: "dark",
      lightClass: "light",
      classTarget: "html",
      stylePreview: true,
    },
  },
};

export default preview;
