---
"@fabric-kit/components": patch
---

Each avatar in `FabricAvatarGroup` is now named by its item's `alt`, or its `name`, for screen readers. Before, `alt` was ignored and an avatar with a custom `tooltip` was read as its initials.
