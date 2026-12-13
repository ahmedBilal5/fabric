---
"@fabric-kit/design-tokens": patch
"@fabric-kit/theme": patch
---

Error text on the error tint now has 4.5:1 contrast in dark mode. It was 4.3:1 on Fabric's default dark surface. The new `dark.statusText` tokens give the text color for each status tint in dark mode, and the theme's `semantic.<status>.text` and the dark status chips use them.
