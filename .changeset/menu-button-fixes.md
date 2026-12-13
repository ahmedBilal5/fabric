---
"@fabric-kit/components": patch
---

`FabricMenuButton` fixes:

- Each menu button has its own menu id. Before, every instance used `fabric-menu`, so `aria-controls` could point at the wrong menu.
- A controlled menu opens beside its trigger. Before, opening it with `open` alone placed it in the corner of the page.
- `tooltip` names the default icon button. Before, the tooltip sat on a wrapper `span` and the button had no name.
- Choosing an item from `items` closes the menu, unless `open` is controlled. Before, the menu stayed open after an action, for example in `FabricBulkActionBar` and `FabricPageHeader`.
