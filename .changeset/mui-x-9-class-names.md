---
"@fabric-kit/theme": patch
"@fabric-kit/charts": patch
---

Fix styles that stopped applying because MUI X 9 renamed the classes they selected. The date picker's popup and action bar take the theme's paper color in light and dark mode again, and pie chart slices have their separating outline again.
