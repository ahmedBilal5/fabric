/**
 * Fabric color tokens. Components read these through the MUI theme's CSS
 * variables, so prefer `var(--mui-palette-*)` in styles and use these values
 * only where a raw color is unavoidable (e.g. canvas drawing, charts).
 *
 * The default is slate: a slate charcoal primary (`brand.primary`) on cool slate grays,
 * with white cards on an off-white page. Status colors keep their conventional hues
 * (green success, amber warning, red error, blue info and running). Every token has a dark-scheme counterpart in `dark`.
 */
// --- Brand ---
export const brand = {
  primary: "#334155",
  primaryLight: "#64748B",
  secondary: "#64748B",
  navy: "#1E293B",
  yellow: "#FFC000",
  info: "#00AEEF",
  grayDark: "#58595B",
  grayLight: "#D1D3D4",
} as const;

// --- Text ---
export const text = {
  primary: "#1E293B",
  secondary: "#5E6E82",
  medium: "#334155",
  muted: "#64748B",
  disabled: "#94A3B8",
  inverse: "#ffffff",
  heading: "#1E293B",
} as const;

// --- Surface / Background ---
export const surface = {
  primary: "#FFFFFF",
  secondary: "#F8FAFC",
  tertiary: "#F1F5F9",
  brandLight: "#F1F5F9",
  info: "#e6f7fe",
  warning: "#fff6d9",
  overlay: "rgba(0, 0, 0, 0.08)",
  // Semantic backgrounds
  queued: "#F1F5F9",
  running: "#EBF9FF",
  success: "#F2FAF0",
  warningBg: "#FEF6EC",
  cancelled: "#FCF1ED",
  error: "#FFEBEB",
  suspended: "#E2E8F0",
  archived: "#E7E9EE",
  unknown: "#E7ECEE",
} as const;

export const scrollbar = {
  thumb: "#94A3B8",
} as const;

// --- Border ---
export const border = {
  default: "#E2E8F0",
  light: "#F1F5F9",
  strong: "#94A3B8",
  focus: "#334155",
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
  queued: "#64748B",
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
  default: { bg: "#F1F5F9", text: "#475569", border: "#E2E8F0", solid: "#64748B" },
  disabled: { bg: "#F1F5F9", text: "#CBD5E1", border: "#E2E8F0" },
} as const;

// --- Tag ---
export const tag = {
  textHover: "#334155",
  dualSub: "#475569",
} as const;

// --- Field ---
export const field = {
  label: "#5E6E82",
  labelHover: "#334155",
  underline: "#CBD5E1",
} as const;

// --- Picker ---
export const picker = {
  sunday: "#A30000",
  selected: "#E2E8F0",
  weekday: "#334155",
  nav: "#5E6E82",
} as const;

// --- Tab ---
export const tab = {
  hover: "#1E293B",
  disabled: "#CBD5E1",
  text: "#5E6E82",
  textHover: "#334155",
  hoverBg: "#F1F5F9",
  pressText: "#0F172A",
} as const;

export const stepper = {
  checkedBg: "#F1F9F1",
  disabledBg: "#E2E8F0",
  label: "#0F172A",
} as const;

// --- Menu ---
export const menu = {
  textHover: "#1E293B",
  bgHover: "#F1F5F9",
  bgPress: "#E2E8F0",
} as const;

export const accordion = {
  hoverBg: "#F8FAFC",
} as const;

export const appShell = {
  text: "#5E6E82",
  hover: "#1E293B",
  toggleBg: "#F1F5F9",
  toggleBgHover: "#F8FAFC",
  toggleBgPress: "#E2E8F0",
  badgeBg: "#CBD5E1",
} as const;

// --- Action (interactive elements) ---
export const action = {
  primary: "#334155",
  primaryHover: "#1E293B",
  primaryActive: "#0F172A",
  secondary: "#334155",
  secondaryHover: "#1E293B",
  disabled: "#94A3B8",
  selected: "#F1F5F9",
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
  gray: "#94A3B8",
  lightGray: "#CBD5E1",
} as const;
// --- Dark mode overrides ---
export const dark = {
  brand: {
    primary: "#CBD5E1",
    primaryLight: "#E2E8F0",
    secondary: "#94A3B8",
    navy: "#E2E8F0",
    yellow: "#ffd54d",
    info: "#67d4f1",
    grayDark: "#a3a5a8",
    grayLight: "#6b6e70",
  },
  text: {
    primary: "#E2E8F0",
    secondary: "#94A3B8",
    medium: "#CBD5E1",
    muted: "#8494A8",
    disabled: "#64748B",
    inverse: "#0F172A",
    heading: "#F1F5F9",
  },
  surface: {
    primary: "#161B22",
    secondary: "#0E1117",
    tertiary: "#1F2630",
    brandLight: "#1F2630",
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
  border: { default: "#334155", light: "#1E293B", strong: "#475569", focus: "#CBD5E1" },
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
      text: "#94A3B8",
      border: "#334155",
      solid: "#94A3B8",
    },
    disabled: { bg: "rgba(160, 160, 160, 0.08)", text: "#64748B", border: "#1E293B" },
  },
  tag: {
    textHover: "#E2E8F0",
    dualSub: "#CBD5E1",
  },
  field: {
    label: "#94A3B8",
    labelHover: "#E2E8F0",
    underline: "#475569",
  },
  picker: {
    sunday: "#e57373",
    selected: "rgba(203, 213, 225, 0.16)",
    weekday: "#94A3B8",
    nav: "#94A3B8",
  },
  tab: {
    hover: "#E2E8F0",
    disabled: "#64748B",
    text: "#94A3B8",
    textHover: "#E2E8F0",
    hoverBg: "rgba(255, 255, 255, 0.08)",
    pressText: "#F1F5F9",
  },
  // Opaque so the connector line never shows through a step icon.
  stepper: {
    checkedBg: "#1c434a",
    disabledBg: "#1E293B",
    label: "#E2E8F0",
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
    text: "#94A3B8",
    hover: "#E2E8F0",
    toggleBg: "rgba(160, 160, 160, 0.12)",
    toggleBgHover: "rgba(160, 160, 160, 0.16)",
    toggleBgPress: "rgba(160, 160, 160, 0.24)",
    badgeBg: "#334155",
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
    primary: "#CBD5E1",
    primaryHover: "rgba(255, 255, 255, 0.08)",
    primaryActive: "#E2E8F0",
    secondary: "#CBD5E1",
    secondaryHover: "#E2E8F0",
    disabled: "#64748B",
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
