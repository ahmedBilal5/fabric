/**
 * The example frame (`example.html?story=<id>`): renders one story, by itself, inside
 * an iframe on a docs page. The frame keeps the page's CSS out of the example and the
 * example's out of the page. It shows the mode and brand chosen in the site header,
 * which it reads from the same storage as the page (see `appearance.ts`).
 *
 * Two query parameters change that, for the theme builder: `mode=light|dark` fixes the mode,
 * and `theme=custom` waits for the page to send `createFabricTheme` options (`ThemeMessage`).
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
import { createFabricTheme } from "@fabric-kit/theme";
import { CssBaseline, type Theme, ThemeProvider } from "@mui/material";
import { type ComponentType, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { type Scheme, useAppearance, useScheme } from "../appearance";
import { brandTheme, SyncScheme } from "../themes";
import { composeStory, type MetaAnnotations, type StoryAnnotations } from "./compose";
import { type FrameMessage, type FrameSize, frameSize, isThemeMessage } from "./messages";

const params = new URLSearchParams(window.location.search);
const modeParam = params.get("mode");
const FIXED_MODE: Scheme | undefined =
  modeParam === "light" || modeParam === "dark" ? modeParam : undefined;
const CUSTOM_THEME = params.get("theme") === "custom";

/** The theme the page sends (`ThemeMessage`), when the frame was opened with `theme=custom`. */
function useCustomTheme(): Theme | undefined {
  const [theme, setTheme] = useState<Theme>();
  // A layout effect, so it listens before the frame posts "ready" and the page replies.
  useLayoutEffect(() => {
    if (!CUSTOM_THEME) return;
    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent || event.origin !== window.location.origin) return;
      if (isThemeMessage(event.data)) setTheme(createFabricTheme(event.data.options));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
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

function Frame({ Story, size }: { Story: ComponentType; size: FrameSize }) {
  const { brand } = useAppearance();
  const siteScheme = useScheme();
  const scheme = FIXED_MODE ?? siteScheme;
  const custom = useCustomTheme();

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
          fullscreen: size.fullscreen,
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
      fullscreen: size.fullscreen,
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
      theme={custom ?? brandTheme(brand)}
      defaultMode={scheme}
      // The site's own setting decides the scheme, not MUI's storage.
      storageManager={null}
      disableTransitionOnChange
    >
      <CssBaseline enableColorScheme />
      <SyncScheme scheme={scheme} />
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
