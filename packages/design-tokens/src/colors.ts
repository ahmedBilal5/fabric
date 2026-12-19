/**
 * Fabric color tokens. Components read these through the MUI theme's CSS
 * variables, so prefer `var(--mui-palette-*)` in styles and use these values
 * only where a raw color is unavoidable (e.g. canvas drawing, charts).
 *
 * The default is neutral: a near-black primary (`brand.primary`) on plain grays,
 * with white backgrounds. Status colors keep their conventional hues (green success, amber warning, red error,
 * blue info and running). Every token has a dark-scheme counterpart in `dark`.
 */
// --- Brand ---
export const brand = {
  primary: "#171717",
  primaryLight: "#525252",
  secondary: "#525252",
  navy: "#000000",
  yellow: "#FFC000",
  info: "#00AEEF",
  grayDark: "#58595B",
  grayLight: "#D1D3D4",
} as const;

// --- Text ---
export const text = {
  primary: "#171717",
  secondary: "#666666",
  medium: "#404040",
  muted: "#737373",
  disabled: "#A3A3A3",
  inverse: "#ffffff",
  heading: "#171717",
} as const;

// --- Surface / Background ---
export const surface = {
  primary: "#ffffff",
  secondary: "#FFFFFF",
  tertiary: "#F5F5F5",
  brandLight: "#F5F5F5",
  info: "#e6f7fe",
  warning: "#fff6d9",
  overlay: "rgba(0, 0, 0, 0.08)",
  // Semantic backgrounds
  queued: "#F5F5F5",
  running: "#EBF9FF",
  success: "#F2FAF0",
  warningBg: "#FEF6EC",
  cancelled: "#FCF1ED",
  error: "#FFEBEB",
  suspended: "#EBEBEB",
  archived: "#E7E9EE",
  unknown: "#E7ECEE",
} as const;

export const scrollbar = {
  thumb: "#979797",
} as const;

// --- Border ---
export const border = {
  default: "#E5E5E5",
  light: "#F0F0F0",
  strong: "#A3A3A3",
  focus: "#171717",
} as const;

// --- Status ---
// Light-mode status colors meet WCAG AA (4.5:1) with white text on top, so they work
// as fills, borders and icons alike. Use `statusText` for text on the pale tints.
export const status = {
  success: "#2E7D32",
  warning: "#B45309",
  error: "#C60000",
  info: "#1F6FB2",
  published: "#0277BD",
  queued: "#666666",
  running: "#0277BD",
  cancelled: "#C2410C",
  suspended: "#757575",
  archived: "#616161",
  unknown: "#455A64",
} as const;

export const statusText = {
  running: "#01579B",
  success: "#276A2B",
  warning: "#92400E",
  cancelled: "#B0431C",
  error: "#A30000",
} as const;

// --- Chip ---
export const chip = {
  text: {
    queued: "#455A64",
    running: "#01579B",
    success: "#276A2B",
    warning: "#92400E",
    cancelled: "#B0431C",
    error: "#A30000",
    suspended: "#616161",
    archived: "#575757",
    unknown: "#455A64",
  },
  default: { bg: "#F5F5F5", text: "#616161", border: "#E5E5E5", solid: "#666666" },
  disabled: { bg: "#F5F5F5", text: "#C7C7C7", border: "#EBEBEB" },
} as const;

// --- Tag ---
export const tag = {
  textHover: "#404040",
  dualSub: "#525252",
} as const;

// --- Field ---
export const field = {
  label: "#666666",
  labelHover: "#404040",
  underline: "#BDBDBD",
} as const;

// --- Picker ---
export const picker = {
  sunday: "#A30000",
  selected: "#EBEBEB",
  weekday: "#404040",
  nav: "#666666",
} as const;

// --- Tab ---
export const tab = {
  hover: "#171717",
  disabled: "#D4D4D4",
  text: "#666666",
  textHover: "#404040",
  hoverBg: "#F5F5F5",
  pressText: "#0A0A0A",
} as const;

export const stepper = {
  checkedBg: "#F1F9F1",
  disabledBg: "#EBEBEB",
  label: "#0A0A0A",
} as const;

// --- Menu ---
export const menu = {
  textHover: "#171717",
  bgHover: "#F5F5F5",
  bgPress: "#EBEBEB",
} as const;

export const accordion = {
  hoverBg: "#FAFAFA",
} as const;

export const appShell = {
  text: "#666666",
  hover: "#171717",
  toggleBg: "#F5F5F5",
  toggleBgHover: "#FAFAFA",
  toggleBgPress: "#EBEBEB",
  badgeBg: "#D4D4D4",
} as const;

// --- Action (interactive elements) ---
export const action = {
  primary: "#171717",
  primaryHover: "#333333",
  primaryActive: "#000000",
  secondary: "#171717",
  secondaryHover: "#262626",
  disabled: "#A3A3A3",
  selected: "#F5F5F5",
} as const;

// --- Labels (categorical) ---
export const labels = {
  gray: "#8c8c8c",
  blue: "#2563eb",
  red: "#dc2626",
  yellow: "#ca8a04",
  green: "#16a34a",
  purple: "#9333ea",
  cyan: "#0891b2",
  brown: "#92400e",
  pink: "#db2777",
} as const;

// --- Charts ---
/**
 * Series colors for charts, in a fixed order: the first series takes slot 1, the
 * second slot 2, and so on. The order keeps neighbors apart for color-blind readers
 * (checked with protanopia and deuteranopia simulation in light and dark mode), so
 * don't reorder it, and don't add a ninth: fold extra series into "Other".
 * Aqua, yellow and pink sit below 3:1 on white, so charts that use them always show
 * a legend and offer a table view.
 */
export const chart = {
  categorical: [
    "#2a78d6", // blue
    "#eb6834", // orange
    "#1baf7a", // aqua
    "#eda100", // yellow
    "#e87ba4", // pink
    "#008300", // green
    "#6250d6", // violet
    "#e34948", // red
  ],
} as const;

/**Random colors that fall outside of all color groups */
export const others = {
  blue: "#0a6fc4",
  black: "#000000",
  gray: "#8F8F8F",
  lightGray: "#C7C7C7",
} as const;
// --- Dark mode overrides ---
export const dark = {
  brand: {
    primary: "#FAFAFA",
    primaryLight: "#E5E5E5",
    secondary: "#D4D4D4",
    navy: "#E5E5E5",
    yellow: "#ffd54d",
    info: "#67d4f1",
    grayDark: "#a3a5a8",
    grayLight: "#6b6e70",
  },
  text: {
    primary: "#FAFAFA",
    secondary: "#A3A3A3",
    medium: "#D4D4D4",
    muted: "#8F8F8F",
    disabled: "#737373",
    inverse: "#0A0A0A",
    heading: "#FAFAFA",
  },
  surface: {
    primary: "#171717",
    secondary: "#0A0A0A",
    tertiary: "#262626",
    brandLight: "#262626",
    info: "#1A2630",
    warning: "#2a2010",
    overlay: "rgba(0, 0, 0, 0.4)",
    queued: "rgba(158, 158, 158, 0.16)",
    running: "rgba(103, 212, 241, 0.16)",
    success: "rgba(74, 222, 128, 0.16)",
    warningBg: "rgba(251, 191, 36, 0.16)",
    cancelled: "rgba(240, 145, 94, 0.16)",
    error: "rgba(248, 113, 113, 0.16)",
    suspended: "rgba(158, 158, 158, 0.16)",
    archived: "rgba(160, 160, 160, 0.16)",
    unknown: "rgba(160, 160, 160, 0.16)",
  },
  border: { default: "#404040", light: "#2E2E2E", strong: "#666666", focus: "#FAFAFA" },
  /** Text on the dark status tints. Error is lighter than `status.error` to reach 4.5:1 on its tint. */
  statusText: {
    running: "#67d4f1",
    success: "#4ade80",
    warning: "#fbbf24",
    cancelled: "#f0915e",
    error: "#fa8a8a",
  },
  status: {
    success: "#4ade80",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#67B6F1",
    infoLight: "rgba(103, 182, 241, 0.24)",
    published: "#67d4f1",
    queued: "#b0b0b0",
    running: "#67d4f1",
    cancelled: "#f0915e",
    suspended: "#bdbdbd",
    archived: "#ABABAB",
    unknown: "#8F8F8F",
  },
  // Status text in dark mode reuses dark.status.*
  chip: {
    default: {
      bg: "rgba(160, 160, 160, 0.16)",
      text: "#A3A3A3",
      border: "#404040",
      solid: "#A3A3A3",
    },
    disabled: { bg: "rgba(160, 160, 160, 0.08)", text: "#737373", border: "#2E2E2E" },
  },
  tag: {
    textHover: "#E5E5E5",
    dualSub: "#D4D4D4",
  },
  field: {
    label: "#A3A3A3",
    labelHover: "#E5E5E5",
    underline: "#5C5C5C",
  },
  picker: {
    sunday: "#e57373",
    selected: "rgba(250, 250, 250, 0.16)",
    weekday: "#A3A3A3",
    nav: "#A3A3A3",
  },
  tab: {
    hover: "#FAFAFA",
    disabled: "#737373",
    text: "#A3A3A3",
    textHover: "#E5E5E5",
    hoverBg: "rgba(255, 255, 255, 0.08)",
    pressText: "#FAFAFA",
  },
  // Opaque so the connector line never shows through a step icon.
  stepper: {
    checkedBg: "#1c434a",
    disabledBg: "#2E2E2E",
    label: "#FAFAFA",
  },
  menu: {
    textHover: "#FFFFFF",
    bgHover: "rgba(255, 255, 255, 0.08)",
    bgPress: "rgba(255, 255, 255, 0.12)",
  },
  accordion: {
    hoverBg: "rgba(255, 255, 255, 0.04)",
  },
  appShell: {
    text: "#A3A3A3",
    hover: "#FAFAFA",
    toggleBg: "rgba(160, 160, 160, 0.12)",
    toggleBgHover: "rgba(160, 160, 160, 0.16)",
    toggleBgPress: "rgba(160, 160, 160, 0.24)",
    badgeBg: "#404040",
  },
  // The same eight hues, stepped for dark surfaces.
  chart: {
    categorical: [
      "#3987e5",
      "#d95926",
      "#199e70",
      "#c98500",
      "#d55181",
      "#008300",
      "#9085e9",
      "#e66767",
    ],
  },
  action: {
    primary: "#FAFAFA",
    primaryHover: "rgba(255, 255, 255, 0.08)",
    primaryActive: "#E5E5E5",
    secondary: "#E5E5E5",
    secondaryHover: "#FAFAFA",
    disabled: "#737373",
    selected: "rgba(255, 255, 255, 0.12)",
  },
} as const;

export type BrandColors = typeof brand;
export type TextColors = typeof text;
export type SurfaceColors = typeof surface;
export type ScrollbarColors = typeof scrollbar;
export type BorderColors = typeof border;
export type StatusColors = typeof status;
export type StatusTextColors = typeof statusText;
export type ChipColors = typeof chip;
export type TagColors = typeof tag;
export type FieldColors = typeof field;
export type PickerColors = typeof picker;
export type TabColors = typeof tab;
export type StepperColors = typeof stepper;
export type MenuColors = typeof menu;
export type AccordionColors = typeof accordion;
export type AppShellColors = typeof appShell;
export type ActionColors = typeof action;
export type LabelColors = typeof labels;
export type ChartColors = typeof chart;
export type DarkColors = typeof dark;
