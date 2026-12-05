/**
 * The example frame (`example.html?story=<id>`): renders one story, by itself, inside
 * an iframe on a docs page. The frame keeps the page's CSS out of the example and the
 * example's out of the page, and gives each example its own light/dark scheme and brand.
 *
 * The example is the same story Storybook shows and tests, composed the same way
 * (see `compose.tsx`).
 */

import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/400.css";

import { files, stories } from "virtual:examples";
import { createFabricTheme, theme as fabricTheme } from "@fabric-kit/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { type Theme, useColorScheme } from "@mui/material/styles";
import { type ComponentType, useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BRAND_PALETTES,
  type BrandName,
  isBrand,
  schemePalette,
} from "../../../../.storybook/brand-palettes";
import { composeStory, type MetaAnnotations, type StoryAnnotations } from "./compose";
import {
  type FrameMessage,
  type FrameSize,
  frameSize,
  isThemeMessage,
  type Scheme,
} from "./messages";

/** The sample brands from Storybook's toolbar, built the way an app builds its theme. */
const themes = new Map<BrandName, Theme>();
function brandTheme(brand: string): Theme {
  if (!isBrand(brand) || brand === "fabric") return fabricTheme;
  let theme = themes.get(brand);
  if (!theme) {
    const p = BRAND_PALETTES[brand];
    theme = createFabricTheme({
      colorSchemes: {
        light: { palette: schemePalette(p.light, "light") },
        dark: { palette: schemePalette(p.dark, "dark") },
      },
    });
    themes.set(brand, theme);
  }
  return theme;
}

function post(message: FrameMessage) {
  if (window.parent !== window) window.parent.postMessage(message, window.location.origin);
}

/** The height the page should give the frame: the story, plus any open menu or popover. */
function contentHeight(root: HTMLElement): number {
  let bottom = root.getBoundingClientRect().bottom;
  for (const el of document.body.children) {
    if (el === root || !(el instanceof HTMLElement)) continue;
    for (const pop of el.querySelectorAll<HTMLElement>(".MuiPaper-root, [role='tooltip']")) {
      // A menu is cut to fit the frame, so use the height it wants, not the one it has.
      const { top, bottom: shown } = pop.getBoundingClientRect();
      bottom = Math.max(bottom, shown, top + pop.scrollHeight) + 16;
    }
  }
  return Math.ceil(bottom + window.scrollY);
}

function SyncScheme({ scheme }: { scheme: Scheme }) {
  const { setMode } = useColorScheme();
  useEffect(() => setMode(scheme), [scheme, setMode]);
  return null;
}

function Frame({ Story, size }: { Story: ComponentType; size: FrameSize }) {
  const [theme, setTheme] = useState<{ scheme: Scheme; brand: string }>({
    scheme: "light",
    brand: "fabric",
  });

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isThemeMessage(event.data)) return;
      setTheme({ scheme: event.data.scheme, brand: event.data.brand });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Report the height whenever the story or an open popover changes size.
  useLayoutEffect(() => {
    // biome-ignore lint/style/noNonNullAssertion: the root element is in example.html.
    const root = document.getElementById("root")!;
    let frame = 0;
    const report = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        post({
          type: "fabric-example:height",
          height: size.height ?? contentHeight(root),
          width: size.width,
        }),
      );
    };
    const resize = new ResizeObserver(report);
    resize.observe(root);
    const portals = new MutationObserver(report);
    portals.observe(document.body, { childList: true, subtree: true, attributes: true });
    document.addEventListener("transitionend", report);
    post({
      type: "fabric-example:ready",
      height: size.height ?? contentHeight(root),
      width: size.width,
    });
    return () => {
      resize.disconnect();
      portals.disconnect();
      document.removeEventListener("transitionend", report);
      cancelAnimationFrame(frame);
    };
  }, [size]);

  return (
    <ThemeProvider
      theme={brandTheme(theme.brand)}
      defaultMode={theme.scheme}
      // Each example has its own scheme: don't share it through localStorage.
      storageManager={null}
      disableTransitionOnChange
    >
      <CssBaseline enableColorScheme />
      <SyncScheme scheme={theme.scheme} />
      <Story />
    </ThemeProvider>
  );
}

function Message({ children }: { children: string }) {
  return <p style={{ margin: 0, font: "14px system-ui, sans-serif" }}>{children}</p>;
}

async function start() {
  // biome-ignore lint/style/noNonNullAssertion: the root element is in example.html.
  const root = createRoot(document.getElementById("root")!);
  const id = new URLSearchParams(window.location.search).get("story") ?? "";
  const entry = stories[id];
  if (!entry) {
    root.render(<Message>{`No example called "${id}".`}</Message>);
    return;
  }
  const [file, exportName] = entry;
  const mod = await files[file]();
  const Story = composeStory(
    mod[exportName] as StoryAnnotations,
    mod.default as MetaAnnotations,
    exportName,
  );
  document.title = `${Story.displayName} · Fabric example`;
  const story = mod[exportName] as StoryAnnotations;
  const meta = mod.default as MetaAnnotations;
  const size = frameSize(
    { ...meta.parameters, ...story.parameters },
    { ...meta.globals, ...story.globals },
  );
  if (size.fullscreen) document.documentElement.classList.add("fullscreen");
  root.render(<Frame Story={Story} size={size} />);
}

start();
