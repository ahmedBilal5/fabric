---
"@fabric-kit/components": minor
---

**Breaking:** remove the MUI components exported under `Fabric` names, and the plain MUI date-picker exports. A `Fabric` name now always means a Fabric component. Import these from MUI instead:

| Removed | Import from MUI |
| --- | --- |
| `FabricBox`, `FabricList`, `FabricListItemText`, `FabricListItemAvatar`, `FabricRawListItem`, `FabricRawRadioGroup`, `FabricFormGroup`, `FabricFormControlLabel`, `FabricInputAdornment` | `Box`, `List`, `ListItemText`, `ListItemAvatar`, `ListItem`, `RadioGroup`, `FormGroup`, `FormControlLabel`, `InputAdornment` from `@mui/material` |
| `FabricTimeline`, `FabricTimelineConnector`, `FabricTimelineContent`, `FabricTimelineDot`, `FabricTimelineItem`, `FabricTimelineSeparator` | `Timeline`, `TimelineConnector`, `TimelineContent`, `TimelineDot`, `TimelineItem`, `TimelineSeparator` from `@mui/lab` |
| `DatePicker`, `TimePicker`, `LocalizationProvider`, `FabricLocalizationProvider` | `@mui/x-date-pickers` |
| `AdapterDayjs` | `@mui/x-date-pickers/AdapterDayjs` |

`@fabric-kit/components` no longer needs `@mui/lab`; remove it from your app unless you use the timeline or `@fabric-kit/versioning`. `FabricDatePicker` and the other Fabric pickers set up their own `LocalizationProvider`, so they need no change.

`@fabric-kit/components` also stops re-exporting the Fabric pickers: import `FabricDatePicker`, `FabricDateRangePicker`, `FabricTimePicker` and their types from `@fabric-kit/date-picker`. Components no longer depends on `@fabric-kit/date-picker`, so the core install no longer needs `@mui/x-date-pickers`; install it with `@fabric-kit/date-picker` or `@fabric-kit/forms`.

The `FabricGridDirection`, `FabricGridOffset`, `FabricGridSize`, `FabricGridSpacing` and `FabricGridWrap` types are removed too; import `GridDirection`, `GridOffset`, `GridSize`, `GridSpacing` and `GridWrap` from `@mui/material/Grid`.
