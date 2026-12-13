---
"@fabric-kit/components": minor
---

**Migrating to 0.3.0.** Every Fabric package is now 0.3.0, and they share one version from here on. A Fabric package exports only what Fabric defines: MUI names come from MUI, and every component has the `Fabric` prefix. Labels show as written; Fabric no longer capitalizes them.

| Removed or renamed | Package it was in | Use instead |
| --- | --- | --- |
| Everything from `@mui/material` and `@mui/material/styles` (`Box`, `Popover`, `styled`, `useTheme`, …) | `components` | `@mui/material`, `@mui/material/styles` |
| `FabricBox`, `FabricList`, `FabricListItemText`, `FabricListItemAvatar`, `FabricRawListItem`, `FabricRawRadioGroup`, `FabricFormGroup`, `FabricFormControlLabel`, `FabricInputAdornment` | `components` | `Box`, `List`, `ListItemText`, `ListItemAvatar`, `ListItem`, `RadioGroup`, `FormGroup`, `FormControlLabel`, `InputAdornment` from `@mui/material` |
| `FabricTimeline`, `FabricTimelineConnector`, `FabricTimelineContent`, `FabricTimelineDot`, `FabricTimelineItem`, `FabricTimelineSeparator` | `components` | `Timeline*` from `@mui/lab` |
| `DatePicker`, `TimePicker`, `LocalizationProvider`, `FabricLocalizationProvider`, `AdapterDayjs` | `components` | `@mui/x-date-pickers` (`AdapterDayjs` from `@mui/x-date-pickers/AdapterDayjs`) |
| `FabricDatePicker`, `FabricDateRangePicker`, `FabricTimePicker` and their types | `components` | `@fabric-kit/date-picker` |
| `FabricGrid`, `FabricGridProps`, `FabricGridDirection`, `FabricGridOffset`, `FabricGridSize`, `FabricGridSpacing`, `FabricGridWrap` | `components` | `Grid` and its types from `@mui/material/Grid`, or `FabricGrid` from `@fabric-kit/primitives` for a CSS grid |
| `FabricDivider`, `FabricDividerProps` | `components` | `FabricDivider` from `@fabric-kit/primitives` |
| `CheckboxGroup`, `CheckboxGroupProps` | `components` | `FabricCheckboxGroup`, `FabricCheckboxGroupProps` |
| Everything from `@mui/x-data-grid` (`GridColDef`, `useGridApiRef`, …) | `datagrid` | `@mui/x-data-grid` |
| Everything from `@mui/x-charts` (`ChartsContainer`, …) | `charts` | `@mui/x-charts` |
| Everything from `@mui/x-date-pickers`, and `AdapterDayjs` | `date-picker` | `@mui/x-date-pickers` |
| Everything from `@mui/x-tree-view`, and `SimpleTreeView`, `TreeItem` and their props types | `tree-view` | `@mui/x-tree-view` |
| `ThemeProvider` | `theme` | `FabricDesignSystemProvider`, or `ThemeProvider` from `@mui/material/styles` with Fabric's `theme` |
| `DesignSystemProvider`, `DesignSystemProviderProps`, `ThemeModeSwitcher` | `theme` | `FabricDesignSystemProvider`, `FabricDesignSystemProviderProps`, `FabricThemeModeSwitcher` |
| `Show`, `Hide`, `ShowProps`, `HideProps` | `primitives` | `FabricShow`, `FabricHide`, `FabricShowProps`, `FabricHideProps` |
| `spacingScale` | `primitives` | `spacing` from `@fabric-kit/design-tokens` |

The one re-export kept is `zodResolver` in `@fabric-kit/forms`, from `@hookform/resolvers/zod`, so a form schema needs one import fewer.

**Dependencies.** `@fabric-kit/components` no longer needs `@mui/lab` or `@mui/x-date-pickers`. Keep `@mui/lab` if you use `@fabric-kit/versioning` or MUI's timeline, and `@mui/x-date-pickers` if you use `@fabric-kit/date-picker` or `@fabric-kit/forms`.

**Labels.** Buttons, menus, tabs, steppers, alerts, the action bar, dialog titles, the sidebar, the user menu and the canvas builder show labels as you write them. Text that relied on the capitalization ("invite member") now shows in lower case; write it in the case you want ("Invite member").
