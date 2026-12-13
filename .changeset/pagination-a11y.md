---
"@fabric-kit/components": patch
---

`FabricPagination` fixes for keyboard and screen-reader users:

- The current page is marked with `aria-current="page"` and stays focusable. Before, it was a disabled button.
- The rows-per-page select is named "Rows per page" (change it with `rowsPerPageLabel`). Before, it had no name.
- Focus stays on the button you pressed after a page change. Before, the page buttons were recreated on every change and focus was lost.
