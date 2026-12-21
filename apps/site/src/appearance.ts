/**
 * The site's appearance: light, dark or system mode, and a sample brand. One setting,
 * saved in localStorage, for the landing page, the docs and every example frame. The
 * frames share the page's origin, so they read the same storage and hear its changes.
 *
 * `appearance-head.ts` applies the mode and brand before the first paint; keep the two in step.
 */

import { useSyncExternalStore } from "react";
import {
  BRAND_PALETTES,
  type BrandName,
  DEFAULT_BRAND,
  isBrand,
} from "../../../.storybook/brand-palettes";
import { APPEARANCE_STORAGE_KEY } from "../appearance-head";

export type Mode = "light" | "dark" | "system";
export type Scheme = "light" | "dark";

export interface Appearance {
  mode: Mode;
  brand: BrandName;
}

export const STORAGE_KEY = APPEARANCE_STORAGE_KEY;
const CHANGE_EVENT = "fabric-site-appearance";
const DEFAULT: Appearance = { mode: "system", brand: DEFAULT_BRAND };

export const MODES: { value: Mode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export const BRANDS = (Object.keys(BRAND_PALETTES) as BrandName[]).map((value) => ({
  value,
  // "Ocean (blue)" → "Ocean"
  label: BRAND_PALETTES[value].title.replace(/\s*\(.*\)$/, ""),
}));

function isMode(value: unknown): value is Mode {
  return value === "light" || value === "dark" || value === "system";
}

/** Reads a stored setting, falling back to the default for anything missing or unknown. */
export function parseAppearance(raw: string | null): Appearance {
  try {
    const data = raw ? (JSON.parse(raw) as Partial<Appearance>) : {};
    return {
      mode: isMode(data.mode) ? data.mode : DEFAULT.mode,
      brand: isBrand(data.brand) ? data.brand : DEFAULT.brand,
    };
  } catch {
    return DEFAULT;
  }
}

function read(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

let cachedRaw: string | null | undefined;
let cached: Appearance = DEFAULT;
function snapshot(): Appearance {
  const raw = read();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parseAppearance(raw);
  }
  return cached;
}

export function setAppearance(next: Partial<Appearance>) {
  const value = { ...snapshot(), ...next };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage is blocked: the change still applies to this page.
    cachedRaw = JSON.stringify(value);
    cached = value;
  }
  applyAppearance();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

/** The scheme a mode shows: "system" follows the operating system. */
export function resolveScheme(mode: Mode, systemDark: boolean): Scheme {
  return mode === "system" ? (systemDark ? "dark" : "light") : mode;
}

function currentScheme(): Scheme {
  return resolveScheme(snapshot().mode, darkQuery().matches);
}

/** Sets the `dark` or `light` class and the `data-brand` attribute that the site's styles and Fabric's theme read. */
export function applyAppearance() {
  const root = document.documentElement;
  const dark = currentScheme() === "dark";
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.dataset.brand = snapshot().brand;
}

function subscribe(onChange: () => void) {
  const query = darkQuery();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  query.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    query.removeEventListener("change", onChange);
  };
}

// The prerender has no storage: it renders the default, and the page updates on hydration.
const serverAppearance = () => DEFAULT;
const serverScheme = (): Scheme => "light";

/** The stored mode and brand. Re-renders when they change here, in another tab or in the page around a frame. */
export function useAppearance(): Appearance {
  return useSyncExternalStore(subscribe, snapshot, serverAppearance);
}

/** The scheme to show now, with "system" resolved. */
export function useScheme(): Scheme {
  return useSyncExternalStore(subscribe, currentScheme, serverScheme);
}

/** Keeps the mode and brand in step when the setting changes in another tab or the system. */
export function watchAppearance() {
  applyAppearance();
  return subscribe(applyAppearance);
}
