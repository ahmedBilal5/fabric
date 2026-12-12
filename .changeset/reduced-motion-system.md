---
"@fabric-kit/theme": patch
---

Animations and transitions now stop for people who turn on reduced motion in their system settings. The theme sets MUI's `motion.reducedMotion` to `"system"` (MUI's default is `"never"`); pass `motion: { reducedMotion: "never" }` to `createFabricTheme` to turn it off.
