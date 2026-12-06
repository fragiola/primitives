---
"@fragiola/primitives": patch
---

Selecting all (`applySelection` with `{ type: "all" }`, Ctrl+A in a Listbox) takes one pass over the options when most of them are already selected: it tested membership with arrays, which was quadratic (50,000 options all selected: seconds; now milliseconds). Same result and order; no API change.
