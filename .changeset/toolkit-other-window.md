---
"@fragiola/primitives": patch
---

The toolkit works on the elements of another window (an iframe, a popup window) while its code runs in the host page, as its docs say. Its `instanceof Node | Element | HTMLElement | KeyboardEvent` checks asked for this window's constructors, so there a press inside a layer counted as a press outside it, `inertOutside` made nothing inert, `watchFocusOutside` never fired, a focus trap pulled back focus that moved inside it and `interceptEscape` saw no key; the same checks in the swipe, scroll area, toast, carousel and hover mechanisms are fixed with them. `startDrag` no longer falls back to the global `window`. Same-window behaviour is unchanged; no API change.
